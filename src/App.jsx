import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import NavBar from "./NavBar";
import Footer from "./Footer";
import ScrollProgress from "./components/ui/ScrollProgress";
import PageTransition from "./components/ui/PageTransition";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import ProjectDetails from "./components/Projects/ProjectDetails";
import Contact from "./components/Contact/Contact";

const SCROLL_TARGET_KEY = "scroll-to-section";

// Reset scroll on route change, unless we intentionally scroll to a home section.
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (sessionStorage.getItem(SCROLL_TARGET_KEY)) return;
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route
          path="/skills"
          element={
            <PageTransition>
              <Skills />
            </PageTransition>
          }
        />
        <Route
          path="/projects"
          element={
            <PageTransition>
              <Projects />
            </PageTransition>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <PageTransition>
              <ProjectDetails />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <ScrollToTop />
      <NavBar />
      <AnimatedRoutes />
      <Footer />
    </MotionConfig>
  );
}
