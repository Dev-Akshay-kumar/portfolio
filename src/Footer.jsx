import { Link } from "react-router-dom";
import Container from "./components/ui/Container";
import SocialLinks from "./components/ui/SocialLinks";
import { navLinks, profile } from "./data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <Link to="/" className="font-display text-lg font-bold">
              <span className="text-gradient">Akshay</span>
              <span className="text-brand">.</span>
            </Link>
            <p className="mt-2 text-sm text-muted max-w-xs">
              Full-stack developer building scalable, user-friendly web apps.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks
              .filter((l) => l.to !== "/")
              .map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm text-muted hover:text-brand transition-colors"
                >
                  {l.label}
                </Link>
              ))}
          </nav>

          <SocialLinks />
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono">Built with React · Tailwind · Framer Motion</p>
        </div>
      </Container>
    </footer>
  );
}
