import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative overflow-hidden bg-stone-100">
        {/* Glass Card */}
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 shadow-xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-100 leading-tight">
              Hi, I’m <span className="text-amber-500">Akshay</span> 👋
            </h1>

            <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
              A passionate{" "}
              <span className="text-slate-100 font-medium">Web Developer</span>{" "}
              building modern, responsive, and user-friendly web applications
              using React and Tailwind CSS.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              <Link
                to="/projects"
                className="px-6 py-3 bg-amber-500 text-slate-100 rounded-lg hover:bg-stone-900  transition font-medium "
              >
                View Projects
              </Link>

              <Link
                to="/contact"
                className="px-6 py-3 border border-amber-500 text-amber-500 rounded-lg hover:bg-amber-500 hover:text-slate-900 transition font-medium"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
