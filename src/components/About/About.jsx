import { Link } from "react-router-dom";
import profileImg from "../../assets/profile.png";

export default function About() {
  return (
    <section className="bg-slate-900/90 md:py-20 py-5 min-h-full">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-slate-100 mb-12">
         <span className="text-amber-500">A</span>BOUT <span className="text-amber-500">M</span>E
        </h2>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT : Profile Card */}
          <div className="border bg-slate-900/90 border-slate-800 shadow-2xl rounded-2xl p-6 text-center">
            <img
              src={profileImg}
              alt="Profile"
              className="w-40 h-40 mx-auto rounded-xl object-cover border border-slate-700"
            />

            <h3 className="mt-4 text-xl font-semibold text-slate-100">
              Akshay Kumar Mahato
            </h3>

            <p className="text-stone-100 text-sm mt-1">
              Web Developer
            </p>
          </div>

          {/* RIGHT : About Text */}
          <div>
            <p className="text-slate-400 leading-relaxed">
              Hi, I’m <span className="text-amber-500 font-medium">Akshay</span>, a
              passionate web developer focused on building modern, responsive,
              and user-friendly web applications.
            </p>

            <p className="mt-4 text-slate-400 leading-relaxed">
              I enjoy working with technologies like React, Tailwind CSS, and
              JavaScript to create clean interfaces and smooth user experiences.
              I’m always eager to learn new tools and improve my skills.
            </p>

            {/* Highlight Line */}
            <p className="mt-6 text-amber-500 font-medium">
              Let’s connect and build something awesome together!
            </p>

            {/* Button */}
            <Link
              to="/contact"
              className="inline-block mt-6 px-6 py-3 bg-amber-500 text-slate-100 rounded-lg hover:bg-stone-900  transition font-medium "
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );  
}
