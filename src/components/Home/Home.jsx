import About from "../About/About.jsx";
import Hero from "./Hero.jsx";
import Skills from "../Skills/Skills.jsx";
import Projects  from "../Projects/Projects.jsx";
import Contact from "../Contact/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}