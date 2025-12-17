import { useState } from "react";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-xl text-amber-500">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-xl font-bold ">
          Akshay<span className="">.</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className="text-white hover:text-amber-500 transition font-medium"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-white hover:text-amber-500 transition font-medium"
          >
            About
          </Link>

          <Link
            to="/skills"
            className="text-white hover:text-amber-500 transition font-medium"
          >
            Skills
          </Link>

          <Link
            to="/projects"
            className="text-white hover:text-amber-500 transition font-medium"
          >
            Projects
          </Link>

          <Link
            to="/contact"
            className="text-white hover:text-amber-500 transition font-medium"
          >
            Contact
          </Link>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-900 hover:text-amber-900 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-900/90 border-t border-amber-500">
          <ul className="flex flex-col space-y-4 px-6 py-4">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-amber-400 font-medium transition"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-amber-400 font-medium transition"
            >
              About
            </Link>

            <Link
              to="/skills"
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-amber-400 font-medium transition"
            >
              Skills
            </Link>

            <Link
              to="/projects"
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-amber-400 font-medium transition"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-amber-400 font-medium transition"
            >
              Contact
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
}
