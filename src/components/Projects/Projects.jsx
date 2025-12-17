import { Link } from "react-router-dom";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import GitHubIcon from "@mui/icons-material/GitHub";
import {projects} from "../../data/projects";

export default function Projects() {
  return (
    <section className="bg-slate-900/90 md:py-20 py-5 min-h-full">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-stone-100 mb-12">
          <span className="text-amber-500">P</span>RO
          <span className="text-amber-500">J</span>EC
          <span className="text-amber-500">T</span>S
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-stone-800">
                {project.title}
              </h3>

              <p className="mt-3 text-stone-600 text-sm">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-stone-100 text-stone-700 text-xs rounded-full border"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <hr className="mt-3" />
              <div className="mt-2 flex items-center justify-between">
                <div className="flex gap-4">
                  <a
                    href={project.live}
                    className="flex items-center gap-1 text-amber-600 text-sm"
                  >
                    <OpenInNewIcon fontSize="small" />
                    Live
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-1 text-stone-700 text-sm"
                  >
                    <GitHubIcon fontSize="small" />
                    Code
                  </a>
                </div>
                <Link
                  to={`/projects/${project.id}`}
                  className="text-sm font-medium text-amber-600 hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link
            to={"/projects"}
            className="text-sm font-medium text-amber-600 hover:underline"
          >
            View More Projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
