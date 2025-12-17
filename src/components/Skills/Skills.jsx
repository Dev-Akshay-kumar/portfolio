export default function Skills() {
  const skills = [
    {
      title: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "VS Code", "Vite", "npm"],
    },
    {
      title: "Foundations",
      items: ["Responsive Design", "UI Basics", "REST APIs"],
    },
  ];

  return (
    <section className="bg-stone-100 md:py-20 py-5 min-h-full">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-stone-800 mb-12">
         <span className="text-amber-500">S</span>KI<span className="text-amber-500">L</span>LS
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {skills.map((group, index) => (
            <div
              key={index}
              className="relative bg-slate-900/90 rounded-3xl p-8 shadow-sm  
                         hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-stone-100 mb-6">
                {group.title}
              </h3>

              {/* Skill Pills */}
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full 
                               text-sm font-medium border border-stone-300
                               hover:bg-amber-600 hover:text-white hover:border-amber-600 
                               transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
