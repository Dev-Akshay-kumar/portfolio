import { useEffect } from "react";
import Hero from "./Hero.jsx";
import About from "../About/About.jsx";
import Skills from "../Skills/Skills.jsx";
import Projects from "../Projects/Projects.jsx";
import Contact from "../Contact/Contact.jsx";

const SCROLL_TARGET_KEY = "scroll-to-section";

export default function Home() {
  useEffect(() => {
    const target = sessionStorage.getItem(SCROLL_TARGET_KEY);
    if (target) {
      sessionStorage.removeItem(SCROLL_TARGET_KEY);
      requestAnimationFrame(() => {
        document
          .getElementById(target)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects limit={3} />
      <Contact />
    </>
  );
}
