import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import GitHubIcon from "@mui/icons-material/GitHub";
import profileImg from "../../assets/profile.png";

const BAR_WIDTHS = [
  2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2,
  1, 3, 2, 1, 4,
];

const facts = [
  { label: "Focus", value: "MERN Stack" },
  { label: "Role", value: "Full-Stack Dev" },
  { label: "Status", value: "Open to work" },
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        index="01."
        eyebrow="About"
        title="A bit"
        accent="about me"
        description="Computer Science student and full-stack developer who enjoys shipping real products."
      />

      <div className="grid md:grid-cols-5 gap-12 items-center">
        {/* Profile — GitHub conference ID card */}
        <Reveal className="md:col-span-2 flex justify-center" as="div">
          <div className="relative w-72">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-brand to-brand-2 opacity-30" />
            <Card hover={false} className="relative overflow-hidden">
              {/* Card header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-surface-2">
                <span className="flex items-center gap-2 text-fg">
                  <GitHubIcon fontSize="small" />
                  <span className="font-mono text-[11px] tracking-widest">
                    GITHUB CONF
                  </span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand/15 text-brand">
                  ATTENDEE
                </span>
              </div>

              {/* Photo */}
              <div className="px-5 pt-5">
                <div className="mx-auto w-36 h-36 rounded-2xl overflow-hidden border border-border">
                  <img
                    src={profileImg}
                    alt="Akshay Kumar Mahato"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Details */}
              <div className="px-5 py-4 text-center">
                <h3 className="font-display text-lg font-bold text-fg">
                  Akshay Kumar Mahato
                </h3>
                <p className="text-sm text-muted">Full-Stack Web Developer</p>
                <p className="mt-1 text-xs font-mono text-brand">
                  @Dev-Akshay-kumar
                </p>
              </div>

              {/* Faux barcode */}
              <div className="px-5 pb-5">
                <div className="flex justify-center items-end gap-[2px] h-8 opacity-80">
                  {BAR_WIDTHS.map((w, i) => (
                    <span
                      key={i}
                      className="h-full bg-fg"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
                <p className="mt-2 text-center text-[10px] font-mono text-muted tracking-widest">
                  AKSHAY-MAHATO · 2025
                </p>
              </div>
            </Card>
          </div>
        </Reveal>

        {/* Text */}
        <Reveal className="md:col-span-3" delay={0.1}>
          <p className="text-fg text-lg leading-relaxed">
            Hi, I’m <span className="font-semibold text-brand">Akshay</span> — a
            passionate developer focused on building scalable, user-friendly
            applications.
          </p>

          <p className="mt-4 text-muted leading-relaxed">
            I turn ideas into real-world products through clean code, intuitive
            interfaces, and efficient backend systems. I’m always exploring
            advanced React patterns, backend architecture, and system design.
          </p>

          <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-muted">
            {[
              "Building full-stack apps with the MERN stack",
              "Exploring React patterns & system design",
              "Aspiring Software Engineer",
              "Believer in clean code & performance",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-brand mt-0.5">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {facts.map((f) => (
              <div key={f.label} className="surface rounded-xl px-4 py-3">
                <p className="text-xs text-muted font-mono">{f.label}</p>
                <p className="text-sm font-medium text-fg mt-0.5">{f.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button to="/contact">Contact Me</Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
