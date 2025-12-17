import { useParams, Link } from "react-router-dom";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { projects } from "../../data/projects";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);  // projects[id]; when string pass - can't fetch beacuse array index like this [0,1,2] 

  if (!project) return <p className="p-10 text-stone-800">
    <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-stone-700 hover:text-amber-600 mb-6 font-medium"
        >
          <ArrowBackIcon fontSize="small" />
          Back to Projects
        </Link>
        <br />
    Project not found</p>;

  return (
    <section className="bg-stone-100 py-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-stone-700 hover:text-amber-600 mb-6 font-medium"
        >
          <ArrowBackIcon fontSize="small" />
          Back to Projects
        </Link>

        {/* Main Card */}
        <div className="bg-slate-900/90 rounded-3xl p-10 shadow-xl text-stone-100">
          {/* Title */}
          <h1 className="text-4xl font-bold">{project.title}</h1>

          {/* Description */}
          <p className="mt-4 leading-relaxed max-w-3xl">
            {project.description}
          </p>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Key Features</h3>
            <ul className="list-disc list-inside space-y-2">
              {project.keyfeatures.map((feature, i) => (
                <li key={i} className="text-stone-200">
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-3">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-stone-100 rounded-full text-sm font-medium shadow-sm text-stone-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Contributors */}
          <div className="mt-8 text-stone-100">
            <h3 className="text-lg font-semibold mb-3">Contributors</h3>
            <ul className="list-disc list-inside ">
              {project.contributors.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>

          {/* Gallery */}
          <div className="mt-10">
            <h3 className="text-lg font-semibold text-stone-100 mb-4">
              Project Gallery
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {project.gallery.map((img, i) => (
                <div
                  key={i}
                  className="h-40 bg-stone-100 rounded-xl flex items-center justify-center text-stone-500 text-sm shadow-sm"
                >
                  {img}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex gap-6">
            <a
              href={project.live}
              className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500 text-stone-100 rounded-lg hover:bg-stone-900 transition font-medium"
            >
              <OpenInNewIcon fontSize="small" />
              Live Demo
            </a>

            <a
              href={project.github}
              className="inline-flex items-center gap-2 px-5 py-3 border border-amber-500 text-slate-100 rounded-lg hover:bg-amber-500 hover:text-stone-100 transition font-medium"
            >
              <GitHubIcon fontSize="small" />
              GitHub Repo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
