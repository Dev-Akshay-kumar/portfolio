import { motion } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiVscodium,
  SiNpm,
  SiPostman,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { Webhook, ShieldCheck } from "lucide-react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Reveal from "../ui/Reveal";
import { skillGroups } from "../../data/skills";

const EASE = [0.22, 1, 0.36, 1];

const categoryIcons = { Code2, Server, Wrench };
const techIcons = {
  react: SiReact,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss,
  tailwind: SiTailwindcss,
  vite: SiVite,
  node: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  git: SiGit,
  github: SiGithub,
  vscode: SiVscodium,
  npm: SiNpm,
  postman: SiPostman,
  vercel: SiVercel,
  render: SiRender,
  rest: Webhook,
  jwt: ShieldCheck,
};

function proficiencyLabel(level) {
  if (level >= 90) return "Expert";
  if (level >= 80) return "Advanced";
  if (level >= 65) return "Intermediate";
  return "Familiar";
}

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        index="02."
        eyebrow="Skills"
        title="My"
        accent="toolkit"
        description="Technologies I use to design, build, and ship web applications — with a sense of where I’m strongest."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {skillGroups.map((group, gi) => {
          const CategoryIcon = categoryIcons[group.icon] || Code2;
          return (
            <Reveal key={group.category} delay={gi * 0.08}>
              <Card className="h-full p-7">
                <div className="flex items-center gap-3 mb-6">
                  <motion.span
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="grid place-items-center h-11 w-11 rounded-xl bg-brand/10 text-brand"
                  >
                    <CategoryIcon size={20} />
                  </motion.span>
                  <h3 className="text-lg font-semibold text-fg">
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {group.items.map((skill, i) => {
                    const TechIcon = techIcons[skill.icon] || Code2;
                    return (
                      <div key={skill.name} className="group flex items-center gap-3">
                        <motion.span
                          whileHover={{ scale: 1.12, y: -2 }}
                          transition={{ type: "spring", stiffness: 300, damping: 18 }}
                          className="grid place-items-center h-9 w-9 shrink-0 rounded-lg bg-surface-2 text-fg group-hover:text-brand transition-colors"
                        >
                          <TechIcon size={18} />
                        </motion.span>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm text-fg truncate">
                              {skill.name}
                            </span>
                            <span className="text-xs font-mono text-muted ml-2">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-surface-2 overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-brand to-brand-2"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true, margin: "-60px" }}
                              transition={{
                                duration: 0.9,
                                delay: i * 0.06,
                                ease: EASE,
                              }}
                            />
                          </div>
                          <p className="mt-1 text-[11px] font-mono text-muted/70">
                            {proficiencyLabel(skill.level)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
