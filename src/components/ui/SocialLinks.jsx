import { motion } from "framer-motion";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { socials } from "../../data/site";

const icons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
};

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {socials.map((s) => {
        const Icon = icons[s.icon];
        return (
          <motion.a
            key={s.name}
            href={s.url}
            target={s.icon === "email" ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={s.name}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="h-11 w-11 grid place-items-center rounded-xl surface text-muted hover:text-brand transition-colors"
          >
            <Icon fontSize="small" />
          </motion.a>
        );
      })}
    </div>
  );
}
