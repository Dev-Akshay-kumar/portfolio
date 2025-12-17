import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Contact() {
  return (
    <section className="bg-stone-100 md:py-20 py-5 min-h-full">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-stone-800 mb-12">
          <span className="text-amber-500">C</span>ONTACT <span className="text-amber-500">M</span>E
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* LEFT: Info */}
          <div>
            <h3 className="text-xl font-semibold text-stone-800">
              Let’s connect
            </h3>

            <p className="mt-4 text-stone-600 leading-relaxed">
              I’m open to internships, freelance work, and collaboration
              opportunities. Feel free to reach out — I’ll get back to you as
              soon as possible.
            </p>

            {/* Contact Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-stone-700">
                <EmailIcon />
                <span>akshay@example.com</span>
              </div>

              <a
                href="https://github.com/"
                target="_blank"
                className="flex items-center gap-3 text-stone-700 hover:text-amber-600 transition"
              >
                <GitHubIcon />
                GitHub
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                className="flex items-center gap-3 text-stone-700 hover:text-amber-600 transition"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="bg-slate-900/90 rounded-3xl p-8 shadow-xl">
            <form className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-stone-100 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg bg-stone-100 text-stone-800 outline-none focus:ring-2 focus:ring-stone-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-100 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-stone-100 text-stone-800 outline-none focus:ring-2 focus:ring-stone-800"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-100 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 rounded-lg bg-stone-100 text-stone-800 outline-none focus:ring-2 focus:ring-stone-800"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 text-stone-100 rounded-lg font-medium hover:bg-stone-900 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
