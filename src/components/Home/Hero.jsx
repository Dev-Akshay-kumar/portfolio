import { motion } from "framer-motion";
import Button from "../ui/Button";
import SocialLinks from "../ui/SocialLinks";
import Container from "../ui/Container";
import { profile } from "../../data/site";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section id="home" className="relative pt-20 pb-24 md:pt-28 md:pb-32">
      <Container className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left: intro */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="font-mono text-sm text-brand mb-4"
          >
            &lt;Full-Stack Web Developer /&gt;
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-fg"
          >
            Akshay Kumar
            <br />
            Mahato
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            className="mt-6 text-lg text-muted max-w-xl leading-relaxed"
          >
            I build scalable, user-friendly web applications with the MERN
            stack — turning ideas into production-ready products through clean
            code and thoughtful system design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button to="/projects">View Work</Button>
            <Button to="/contact" variant="secondary">
              Get in Touch
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8"
          >
            <SocialLinks />
          </motion.div>
        </div>

        {/* Right: terminal card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="surface rounded-2xl overflow-hidden shadow-xl"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
            <span className="h-3 w-3 rounded-full bg-green-400/80" />
            <span className="ml-2 font-mono text-xs text-muted">
              akshay@portfolio
            </span>
          </div>
          <div className="p-5 font-mono text-sm leading-7 text-muted">
            <p>
              <span className="text-brand">$</span> whoami
            </p>
            <p className="text-fg">akshay-mahato</p>
            <p className="mt-3">
              <span className="text-brand">$</span> stack --list
            </p>
            <p className="text-fg">
              React · Node.js · Express · MongoDB
            </p>
            <p className="mt-3">
              <span className="text-brand">$</span> cat focus.txt
            </p>
            <p className="text-fg">
              Building scalable full-stack apps
              <span className="inline-block w-2 h-4 ml-1 align-middle bg-brand animate-pulse" />
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
