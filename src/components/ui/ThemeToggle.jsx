import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle color theme"
      className="h-10 w-10 grid place-items-center rounded-xl surface text-muted hover:text-brand transition-colors"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 90 }}
          transition={{ duration: 0.2 }}
        >
          {isDark ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
