import { profile } from "@/data/profile";

export type Command = {
  id: string;
  label: string;
  keywords: string;
  run: "scroll" | "external" | "copy" | "route";
  target: string;
};

export const commands: Command[] = [
  { id: "home", label: "Go to Home", keywords: "home top start", run: "scroll", target: "home" },
  { id: "about", label: "Go to About", keywords: "about story", run: "scroll", target: "about" },
  { id: "skills", label: "View Skills", keywords: "skills tech stack", run: "scroll", target: "skills" },
  { id: "projects", label: "View Projects", keywords: "projects work portfolio", run: "scroll", target: "projects" },
  { id: "experience", label: "View Experience", keywords: "experience timeline education", run: "scroll", target: "experience" },
  { id: "achievements", label: "View Achievements", keywords: "achievements awards honours", run: "scroll", target: "achievements" },
  { id: "arcade", label: "Play Arcade", keywords: "arcade game play breakout", run: "scroll", target: "arcade" },
  { id: "contact", label: "Contact Me", keywords: "contact email reach", run: "scroll", target: "contact" },
  { id: "settings", label: "Open Settings", keywords: "settings preferences sound music effects motion", run: "route", target: "/settings" },
  { id: "github", label: "Open GitHub", keywords: "github code repos", run: "external", target: profile.github },
  { id: "linkedin", label: "Open LinkedIn", keywords: "linkedin profile", run: "external", target: profile.linkedin },
  { id: "copy-email", label: "Copy Email", keywords: "copy email address", run: "copy", target: profile.email },
];
