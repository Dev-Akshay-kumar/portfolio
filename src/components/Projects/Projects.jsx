import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

export default function Projects({ limit }) {
  const shown = limit ? projects.slice(0, limit) : projects;

  return (
    <Section id="projects">
      <SectionHeading
        index="03."
        eyebrow="Projects"
        title="Selected"
        accent="work"
        description="A few products I’ve designed and built — from trading platforms to hackathon systems."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {limit && (
        <Reveal className="text-center mt-12" delay={0.1}>
          <Button to="/projects" variant="secondary">
            View All Projects
          </Button>
        </Reveal>
      )}
    </Section>
  );
}
