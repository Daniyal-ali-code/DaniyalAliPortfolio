import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import GitHub from "@/components/GitHub";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Arcade from "@/components/Arcade";

export default function Page() {
  return (
    <Shell>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />
      <GitHub />
      <Contact />
      <Arcade />
      <Footer />
    </Shell>
  );
}
