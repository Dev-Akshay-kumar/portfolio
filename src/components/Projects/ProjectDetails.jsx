import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import Card from "../ui/Card";
import Tag from "../ui/Tag";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { projects } from "../../data/projects";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <section className="py-24">
        <Container className="text-center">
          <p className="text-muted">Project not found.</p>
          <Link
            to="/projects"
            className="mt-4 inline-flex items-center gap-2 text-brand hover:underline"
          >
            <ArrowBackIcon fontSize="small" />
            Back to Projects
          </Link>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-muted hover:text-brand transition-colors mb-8"
          >
            <ArrowBackIcon fontSize="small" />
            Back to Projects
          </Link>

          <Card className="overflow-hidden p-0">
            {project.images?.[0] && (
              <div className="relative h-56 md:h-72 w-full overflow-hidden bg-surface-2">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas/70 to-transparent" />
              </div>
            )}

            <div className="p-8 md:p-12">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-fg">
              {project.title}
            </h1>
            <p className="mt-4 text-muted leading-relaxed max-w-3xl">
              {project.description}
            </p>

            <div className="mt-8 grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-fg mb-3 font-mono">
                  Key Features
                </h3>
                <ul className="space-y-2 text-muted">
                  {project.keyfeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="text-brand mt-0.5">▹</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-fg mb-3 font-mono">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>

                <h3 className="text-sm font-semibold text-fg mt-6 mb-3 font-mono">
                  Contributors
                </h3>
                <ul className="space-y-1 text-muted">
                  {project.contributors.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-semibold text-fg mb-4 font-mono">
                Gallery
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {(project.images?.length ? project.images : project.gallery).map(
                  (img, i) =>
                    typeof img === "string" && img.startsWith("http") === false ? (
                      <div
                        key={i}
                        className="h-40 overflow-hidden rounded-xl border border-border bg-surface-2"
                      >
                        <img
                          src={img}
                          alt={`${project.title} screenshot ${i + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        key={i}
                        className="h-40 grid place-items-center text-muted text-sm border border-border bg-surface-2 rounded-xl"
                      >
                        {img}
                      </div>
                    )
                )}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={project.live} disabled={project.live === "#"}>
                <OpenInNewIcon fontSize="small" />
                Live Demo
              </Button>
              <Button href={project.github} variant="secondary">
                <GitHubIcon fontSize="small" />
                Source Code
              </Button>
            </div>
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
