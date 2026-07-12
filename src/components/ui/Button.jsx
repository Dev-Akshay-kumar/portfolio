import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const MotionLink = motion(Link);
const MotionA = motion.a;

const base =
  "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

const styles = {
  primary: "bg-brand text-white hover:bg-brand/90 shadow-sm",
  secondary:
    "bg-surface-2 border border-border text-fg hover:border-brand hover:text-brand",
  ghost: "text-muted hover:text-fg",
};

const tap = { scale: 0.97 };
const hover = { y: -2 };

export default function Button({
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  children,
  ...rest
}) {
  const cls = `${base} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <MotionLink to={to} className={cls} whileHover={hover} whileTap={tap} {...rest}>
        {children}
      </MotionLink>
    );
  }

  if (href && !disabled) {
    return (
      <MotionA
        href={href}
        className={cls}
        whileHover={hover}
        whileTap={tap}
        {...rest}
      >
        {children}
      </MotionA>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      whileHover={disabled ? undefined : hover}
      whileTap={disabled ? undefined : tap}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
