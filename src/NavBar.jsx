import { useEffect, useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "./data/site";
import ThemeToggle from "./components/ui/ThemeToggle";
import Container from "./components/ui/Container";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const SCROLL_TARGET_KEY = "scroll-to-section";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("/");
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll-aware header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setOpen(false), [location.pathname]);

  // Active link: scroll-spy on home, route match on subpages
  useEffect(() => {
    if (location.pathname !== "/") {
      setActive(
        location.pathname.startsWith("/projects") ? "/projects" : location.pathname
      );
      return;
    }

    const sections = ["home", "about", "skills", "projects", "contact"];
    const onScroll = () => {
      const line = window.scrollY + window.innerHeight * 0.35;
      let current = "/";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = id === "home" ? "/" : "/" + id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const handleNavClick = (e, to) => {
    if (to === "/") {
      e.preventDefault();
      if (location.pathname !== "/") navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (location.pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(to.replace("/", ""));
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      e.preventDefault();
      sessionStorage.setItem(SCROLL_TARGET_KEY, to.replace("/", ""));
      navigate("/");
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "surface/80 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <Container className="h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => {
            if (location.pathname !== "/") navigate("/");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-display text-lg font-bold tracking-tight"
        >
          <span className="text-gradient">Akshay</span>
          <span className="text-brand">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => {
            const isActive = active === l.to;
            return (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={(e) => handleNavClick(e, l.to)}
                className="relative px-3 py-2 text-sm font-medium text-muted hover:text-fg transition-colors"
              >
                {l.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-brand"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="md:hidden h-10 w-10 grid place-items-center rounded-xl surface text-muted hover:text-brand transition-colors"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden surface border-t border-border"
          >
            <Container className="py-3 flex flex-col">
              {navLinks.map((l) => {
                const isActive = active === l.to;
                return (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/"}
                    onClick={(e) => handleNavClick(e, l.to)}
                    className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "text-brand bg-brand/10"
                        : "text-muted hover:text-fg"
                    }`}
                  >
                    {l.label}
                  </NavLink>
                );
              })}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
