#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = process.cwd();
const sourceRoot = path.join(root, "src");
const nextEnvPath = path.join(root, "next-env.d.ts");
const packagePath = path.join(root, "package.json");
const tsconfigPath = path.join(root, "tsconfig.json");
const jsconfigPath = path.join(root, "jsconfig.json");
const workflowPath = path.join(root, ".github", "workflows", "ci.yml");

function fail(message) {
  console.error("\nMigration stopped: " + message);
  process.exit(1);
}

if (!fs.existsSync(packagePath) || !fs.existsSync(sourceRoot)) {
  fail("Run this command from the portfolio repository root.");
}

const branch = execFileSync("git", ["branch", "--show-current"], { encoding: "utf8" }).trim();
if (branch !== "chore/javascript-migration") {
  fail('Switch to "chore/javascript-migration" before running this migration. Current branch: ' + branch);
}

let ts;
try {
  ts = require("typescript");
} catch {
  fail("TypeScript is not installed. Run npm install before starting the migration.");
}

const sourceFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (/\.tsx?$/.test(entry.name)) sourceFiles.push(fullPath);
  }
}
walk(sourceRoot);

if (sourceFiles.length === 0) fail("No TypeScript source files were found under src/.");

const plans = sourceFiles.map((sourcePath) => {
  const isDeclaration = /\.d\.ts$/.test(sourcePath);
  const outputPath = isDeclaration
    ? null
    : sourcePath.replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js");

  if (outputPath && fs.existsSync(outputPath) && !sourceFiles.includes(outputPath)) {
    fail("Refusing to overwrite an existing JavaScript file: " + path.relative(root, outputPath));
  }

  if (isDeclaration) return { sourcePath, outputPath, output: null };

  const source = fs.readFileSync(sourcePath, "utf8");
  const result = ts.transpileModule(source, {
    fileName: sourcePath,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.Preserve,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
      sourceMap: false,
      inlineSourceMap: false,
      removeComments: false
    }
  });

  const errors = (result.diagnostics || []).filter((item) => item.category === ts.DiagnosticCategory.Error);
  if (errors.length) {
    const details = errors.map((item) => ts.flattenDiagnosticMessageText(item.messageText, "\n")).join("\n");
    fail("Could not safely transpile " + path.relative(root, sourcePath) + ":\n" + details);
  }

  return { sourcePath, outputPath, output: result.outputText };
});

// Write converted files first; only then remove the TypeScript originals.
for (const plan of plans) {
  if (plan.outputPath) {
    fs.writeFileSync(plan.outputPath, plan.output, "utf8");
  }
}
for (const plan of plans) {
  fs.rmSync(plan.sourcePath, { force: true });
}

if (fs.existsSync(tsconfigPath)) fs.rmSync(tsconfigPath);
if (fs.existsSync(nextEnvPath)) fs.rmSync(nextEnvPath);
fs.writeFileSync(jsconfigPath, JSON.stringify({
  compilerOptions: {
    baseUrl: ".",
    paths: { "@/*": ["./src/*"] }
  }
}, null, 2) + "\n", "utf8");

const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
delete packageJson.scripts["migrate:javascript"];
delete packageJson.scripts.lint;
for (const dependency of ["typescript", "@types/node", "@types/react", "@types/react-dom"]) {
  delete packageJson.dependencies?.[dependency];
  delete packageJson.devDependencies?.[dependency];
}
fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + "\n", "utf8");

if (fs.existsSync(workflowPath)) {
  let workflow = fs.readFileSync(workflowPath, "utf8");
  workflow = workflow.replace(
    /      - name: Type-check\r?\n        run: npm run lint\r?\n/,
    ""
  );
  fs.writeFileSync(workflowPath, workflow, "utf8");
}

// Regenerate the lockfile using the repository's installed npm version.
try {
  execFileSync("npm", ["install", "--package-lock-only", "--ignore-scripts"], { stdio: "inherit" });
} catch {
  fail("Source conversion completed, but npm could not regenerate package-lock.json. Run npm install --package-lock-only manually.");
}

// Remove the one-time migration utility so the repository does not retain TypeScript tooling.
const scriptPath = path.join(root, "scripts", "migrate-to-javascript.cjs");
if (fs.existsSync(scriptPath)) fs.rmSync(scriptPath);
const scriptsDirectory = path.dirname(scriptPath);
if (fs.existsSync(scriptsDirectory) && fs.readdirSync(scriptsDirectory).length === 0) {
  fs.rmdirSync(scriptsDirectory);
}

console.log("\nConverted " + plans.filter((plan) => plan.outputPath).length + " TypeScript source files.");
console.log("Removed " + plans.length + " TypeScript source/declaration files.");
console.log("Created jsconfig.json and updated package.json, package-lock.json, and CI.");
console.log("Next: run npm ci, npm run build, then inspect and commit the changes.");
