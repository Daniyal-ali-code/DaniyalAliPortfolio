export type Category = "Frontend" | "Backend" | "Programming" | "Databases" | "Systems" | "AI/ML" | "Tools";
export type Level = "Intermediate" | "Basic" | "Independent";

export type Skill = {
  id: string;
  name: string;
  category: Category;
  level: Level;
  usage: string;
  projects: string[];
};

export const categories: Category[] = ["Frontend", "Backend", "Programming", "Databases", "Systems", "AI/ML", "Tools"];

export const skills: Skill[] = [
  { id: "react", name: "React", category: "Frontend", level: "Intermediate", usage: "Built component-based interfaces in FixMyArea and Gatekeeper.", projects: ["fixmyarea", "gatekeeper"] },
  { id: "nextjs", name: "Next.js", category: "Frontend", level: "Intermediate", usage: "App Router pages and Route Handlers for FixMyArea's full-stack API.", projects: ["fixmyarea"] },
  { id: "javascript", name: "JavaScript", category: "Programming", level: "Intermediate", usage: "Primary language for FixMyArea and the Next.js app.", projects: ["fixmyarea", "food-recipe"] },
  { id: "typescript", name: "TypeScript", category: "Programming", level: "Basic", usage: "Used in Gatekeeper's client and server code.", projects: ["gatekeeper"] },
  { id: "html-css", name: "HTML & CSS", category: "Frontend", level: "Independent", usage: "Built a multi-page recipe site with a custom CSS design system and dark mode.", projects: ["food-recipe"] },
  { id: "express", name: "Express / Node.js", category: "Backend", level: "Independent", usage: "Versioned REST API with validation, auth middleware and role checks in Gatekeeper.", projects: ["gatekeeper"] },
  { id: "postgres", name: "PostgreSQL / SQL", category: "Databases", level: "Intermediate", usage: "Schema design and migrations for FixMyArea through Supabase.", projects: ["fixmyarea"] },
  { id: "mongodb", name: "MongoDB", category: "Databases", level: "Independent", usage: "Mongoose models, indexes and aggregation pipelines in Gatekeeper.", projects: ["gatekeeper"] },
  { id: "cpp", name: "C++", category: "Programming", level: "Intermediate", usage: "Built the Process Management Simulator with C++17 and Qt 6.", projects: ["process-simulator"] },
  { id: "java", name: "Java", category: "Programming", level: "Intermediate", usage: "Listed skill; used in academic coursework.", projects: [] },
  { id: "python", name: "Python", category: "Programming", level: "Intermediate", usage: "Built Gestify, a desktop app using MediaPipe and CustomTkinter.", projects: ["gestify"] },
  { id: "linux", name: "Linux / Fedora", category: "Systems", level: "Intermediate", usage: "Build steps documented for Fedora in the Process Management Simulator.", projects: ["process-simulator"] },
  { id: "process-scheduling", name: "OS Concepts", category: "Systems", level: "Intermediate", usage: "Modeled the five-state process lifecycle and FCFS, SJF and Round Robin scheduling.", projects: ["process-simulator"] },
  { id: "ml-ai", name: "Machine Learning & AI", category: "AI/ML", level: "Intermediate", usage: "Gestify uses MediaPipe hand tracking, a TFLite keypoint classifier and faster-whisper speech-to-text.", projects: ["gestify"] },
  { id: "figma", name: "Figma / UI Design", category: "Tools", level: "Intermediate", usage: "Listed skill; no dedicated Figma work is shown in these repositories.", projects: [] },
  { id: "git", name: "Git & GitHub", category: "Tools", level: "Independent", usage: "Version control for all listed repositories.", projects: [] },
];
