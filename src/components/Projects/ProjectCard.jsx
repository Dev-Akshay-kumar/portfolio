import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Card from "../ui/Card";
import Tag from "../ui/Tag";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";

export default function ProjectCard({ project }) {
  const cover = project.images?.[0];
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      {cover && (
        <div className="relative h-44 overflow-hidden bg-surface-2">
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas/60 to-transparent" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-fg group-hover:text-brand transition-colors">
            {project.title}
          </h3>
          <span className="text-muted group-hover:text-brand transition-colors">
            <OpenInNewIcon fontSize="small" />
          </span>
        </div>

      <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
        <div className="flex gap-4">
          <a
            href={project.live}
            target={project.live !== "#" ? "_blank" : undefined}
            rel="noreferrer"
            className="flex items-center gap-1 text-sm text-muted hover:text-brand transition-colors"
          >
            <OpenInNewIcon fontSize="small" />
            Live
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-sm text-muted hover:text-brand transition-colors"
          >
            <GitHubIcon fontSize="small" />
            Code
          </a>
        </div>
        <Link
          to={`/projects/${project.id}`}
          className="text-sm font-medium text-brand hover:underline"
        >
          Details →
        </Link>
      </div>
      </div>
    </Card>
  );
}
