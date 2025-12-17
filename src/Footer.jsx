import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
  return (
    <footer className="bg-slate-900/90 text-stone-200">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-10">
          
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-stone-100">
              Akshay<span className="text-amber-500">.</span>
            </h3>
            <p className="mt-3 text-sm text-stone-400 leading-relaxed">
              Web developer focused on building clean, modern, and
              user-friendly web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-stone-100 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-amber-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-amber-400 transition">
                  About
                </a>
              </li>
              <li>
                <a href="/projects" className="hover:text-amber-400 transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-amber-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-stone-100 uppercase tracking-wide">
              Connect
            </h4>
            <div className="mt-4 flex gap-4">
              <a
                href="https://github.com/"
                target="_blank"
                className="hover:text-amber-400  hover:-translate-y-1  transition-all duration-300"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                className="hover:text-amber-400  hover:-translate-y-1 transition-all duration-300"
              >
                <LinkedInIcon />
              </a>
              <a
                href="mailto:akshay@example.com"
                className="hover:text-amber-400  hover:-translate-y-1 transition-all duration-300"
              >
                <EmailIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-stone-700"></div>

        {/* Bottom */}
        <div className="text-center text-sm text-stone-400">
          © {new Date().getFullYear()} Akshay Mahato. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
