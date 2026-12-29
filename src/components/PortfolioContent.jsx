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

export default function PortfolioContent() {
    const { settings } = useSettings();
    if (settings.viewMode === "recruiter")
        return <RecruiterView />;
    return (
      <>
        <div className="arcade-atmosphere" aria-hidden="true">
          <div className="arcade-atmosphere__grid" />
          <div className="arcade-atmosphere__scan" />
          <div className="arcade-atmosphere__pixels" />
        </div>
        <div className="arcade-world-content">
          <Hero />
          <div className="game-reveal"><About /></div>
          <div className="game-reveal"><Skills /></div>
          <div className="game-reveal"><Projects /></div>
          <div className="game-reveal"><Experience /></div>
          <div className="game-reveal"><Achievements /></div>
          <div className="game-reveal"><GitHub /></div>
          <div className="game-reveal"><Contact /></div>
          <div className="game-reveal"><Arcade /></div>
          <Footer />
        </div>
      </>
    );
}
