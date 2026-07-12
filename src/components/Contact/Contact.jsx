import { useEffect, useState } from "react";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SocialLinks from "../ui/SocialLinks";
import { profile } from "../../data/site";

const DRAFT_KEY = "contact-draft";

const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);

  // Restore persisted draft
  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      try {
        setForm(JSON.parse(saved));
      } catch {
        /* ignore malformed draft */
      }
    }
  }, []);

  // Persist draft on change
  useEffect(() => {
    if (sent) return;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
  }, [form, sent]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.removeItem(DRAFT_KEY);
    setSent(true);
  };

  const reset = () => {
    setForm(empty);
    setSent(false);
  };

  return (
    <Section id="contact">
      <SectionHeading
        index="04."
        eyebrow="Contact"
        title="Get in"
        accent="touch"
        description="Open to internships, freelance work, and collaboration. Drop a message and I’ll reply soon."
      />

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left: info */}
        <Reveal>
          <h3 className="text-2xl font-semibold text-fg">Let’s connect</h3>
          <p className="mt-4 text-muted leading-relaxed max-w-md">
            Whether it’s a project, a role, or just to say hi — my inbox is
            always open.
          </p>

          <div className="mt-8 space-y-4 text-muted">
            <a
              href={`mailto:${profile.email}`}
              className="block hover:text-brand transition-colors"
            >
              {profile.email}
            </a>
            <a
              href="https://www.linkedin.com/in/akshay-kumar-mahato"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-brand transition-colors"
            >
              linkedin.com/in/akshay-kumar-mahato
            </a>
          </div>

          <SocialLinks className="mt-8" />
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <Card className="p-7">
            {sent ? (
              <div className="text-center py-10">
                <div className="text-3xl mb-3">✅</div>
                <p className="text-fg font-medium">Thanks! Your message was sent.</p>
                <button
                  onClick={reset}
                  className="mt-4 text-sm text-brand hover:underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium text-fg mb-1.5">
                    Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg bg-surface-2 text-fg placeholder:text-muted/70 border border-border outline-none focus:border-brand transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-fg mb-1.5">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-surface-2 text-fg placeholder:text-muted/70 border border-border outline-none focus:border-brand transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-fg mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                    required
                    placeholder="Write your message..."
                    className="w-full px-4 py-3 rounded-lg bg-surface-2 text-fg placeholder:text-muted/70 border border-border outline-none focus:border-brand transition-colors resize-none"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            )}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
