"use client";

import { expertise, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Expertise() {
  const t = useT();

  return (
    <Section
      id="expertise"
      index="02"
      label={t(ui.nav.expertise)}
      title={t(ui.sections.expertise)}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {expertise.map((e, i) => (
          <Reveal key={i} delay={(i % 3) * 80}>
            <div className="card p-6 h-full">
              <div className="mono text-xs text-faint mb-3">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-semibold text-lg mb-2">{t(e.title)}</h3>
              <p className="text-muted text-sm leading-relaxed">{t(e.desc)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
