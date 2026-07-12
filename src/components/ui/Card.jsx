import { motion } from "framer-motion";
import { EASE } from "./Reveal";

export default function Card({ className = "", children, hover = true, ...rest }) {
  return (
    <motion.div
      className={`surface rounded-2xl ${className}`}
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export { EASE };
