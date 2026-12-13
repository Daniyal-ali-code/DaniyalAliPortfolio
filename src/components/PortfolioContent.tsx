"use client";

import { useSettings } from "@/lib/settings";
import RecruiterView from "./RecruiterView";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Achievements from "./Achievements";
import GitHub from "./GitHub";
import Contact from "./Contact";
import Footer from "./Footer";
import Arcade from "./Arcade";
import DemoGallery from "./DemoGallery";

export default function PortfolioContent() {
  const { settings } = useSettings();
  if (settings.viewMode === "recruiter") return <RecruiterView />;
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <DemoGallery />
      <Experience />
      <Achievements />
      <GitHub />
      <Contact />
      <Arcade />
      <Footer />
    </>
  );
}
