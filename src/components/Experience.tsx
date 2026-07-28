"use client";

import { experience, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Experience() {
  const t = useT();

  return (
    <Section
      id="experience"
      index="03"
      label={t(ui.nav.experience)}
      title={t(ui.sections.experience)}
    >
      <div className="relative">
        {/* timeline spine */}
        <div className="absolute left-0 md:left-2 top-2 bottom-2 w-px bg-border" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 60}>
              <div className="relative pl-8 md:pl-12">
                <span className="absolute left-0 md:left-2 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-accent ring-4 ring-[color:var(--bg)]" />

                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                  <h3 className="text-xl font-semibold">
                    {t(job.role)}
                    <span className="text-accent"> · {job.company}</span>
                  </h3>
                  <span className="mono text-sm text-faint whitespace-nowrap">
                    {t(job.period)}
                  </span>
                </div>
                <p className="mono text-xs text-faint mb-4">{t(job.location)}</p>

                <ul className="space-y-2 mb-4">
                  {t(job.bullets).map((b, j) => (
                    <li key={j} className="flex gap-3 text-muted leading-relaxed">
                      <span className="text-accent mono mt-1 text-xs">▹</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
