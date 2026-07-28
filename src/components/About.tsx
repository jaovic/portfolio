"use client";

import { about, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Section from "./Section";
import Reveal from "./Reveal";

const focus = ["Payments", "iGaming", "Security · LGPD", "Bug bounty · CTF", "Scrum / Kanban"];

export default function About() {
  const t = useT();
  const paragraphs = t(about);

  return (
    <Section id="about" index="01" label={t(ui.sections.about)} title={t(ui.sections.about)}>
      <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-12">
        <Reveal className="space-y-5 text-muted text-lg leading-relaxed">
          {paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-fg" : ""}>
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <div className="card p-6">
            <p className="mono text-xs text-faint uppercase tracking-widest mb-4">
              focus
            </p>
            <ul className="space-y-3">
              {focus.map((f) => (
                <li key={f} className="flex items-center gap-3 text-fg">
                  <span className="text-accent mono">→</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
