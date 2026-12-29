"use client";
import { useState } from "react";
import { profile } from "@/data/profile";
export default function Contact() {
    const [copied, setCopied] = useState("idle");
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied("ok");
        }
        catch {
            setCopied("fail");
        }
        setTimeout(() => setCopied("idle"), 2500);
    };
    return (<section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">07 / Contact</p>
      <h2 id="contact-title" className="section-title mt-3">Open a channel</h2>
      <p className="mt-4 max-w-2xl text-muted">
        I am looking for software engineering and full-stack internships, and early-career roles. Email is the fastest way to reach me.
      </p>

      <div className="brut-card mt-10 max-w-2xl p-6 font-mono text-sm">
        <p className="text-muted">$ contact --show</p>
        <dl className="mt-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            <dt className="w-24 text-muted">email</dt>
            <dd><a href={`mailto:${profile.email}`} className="text-lime underline underline-offset-4">{profile.email}</a></dd>
          </div>
          <div className="flex flex-wrap gap-2">
            <dt className="w-24 text-muted">linkedin</dt>
            <dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan underline underline-offset-4">linkedin.com/in/daniyal-ali-code<span className="sr-only"> (opens in new tab)</span></a></dd>
          </div>
          <div className="flex flex-wrap gap-2">
            <dt className="w-24 text-muted">github</dt>
            <dd><a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-cyan underline underline-offset-4">github.com/Daniyal-ali-code<span className="sr-only"> (opens in new tab)</span></a></dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="brut-btn brut-btn-primary">Copy email</button>
          <a href={`mailto:${profile.email}`} className="brut-btn">Open email app</a>
        </div>
        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-cyan">
          {copied === "ok" && "Email copied to clipboard."}
          {copied === "fail" && `Copy failed. Email is ${profile.email}.`}
        </p>
      </div>
    </section>);
}
