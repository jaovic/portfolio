"use client";

import { ArrowUpRight, Lock } from "lucide-react";
import { caseStudies, repos, ui, GITHUB_URL } from "@/data/content";
import { useT } from "@/lib/i18n";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Work() {
  const t = useT();

  return (
    <Section id="work" index="04" label={t(ui.nav.work)} title={t(ui.sections.work)}>
      {/* CASE STUDIES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-14">
        {caseStudies.map((c, i) => (
          <Reveal key={i} delay={(i % 3) * 80}>
            <article className="card p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="mono text-xs text-accent">{t(ui.labels.caseStudy)}</span>
                <Lock size={13} className="text-faint" />
              </div>
              <h3 className="font-semibold text-lg mb-2 leading-snug">{t(c.title)}</h3>
              <p className="text-muted text-sm leading-relaxed mb-4">{t(c.summary)}</p>

              <ul className="space-y-2 mb-5">
                {t(c.highlights).map((h, j) => (
                  <li key={j} className="flex gap-2 text-sm text-fg/90">
                    <span className="text-accent mono mt-0.5 text-xs">▹</span>
                    <span className="text-muted">{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {c.stack.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mono text-[11px] text-faint mt-4">{t(ui.labels.proprietary)}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* REPOS */}
      <Reveal>
        <div className="flex items-baseline gap-4 mb-6">
          <span className="section-label">{t(ui.sections.repos)}</span>
          <span className="flex-1 h-px bg-border" />
          <a
            href={`${GITHUB_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="mono text-xs text-muted hover:text-accent transition-colors inline-flex items-center gap-1"
          >
            {t(ui.labels.allRepos)} <ArrowUpRight size={13} />
          </a>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((r, i) => (
          <Reveal key={r.name} delay={i * 80}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-6 flex flex-col h-full group"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="mono font-semibold text-fg">{r.name}</h4>
                <ArrowUpRight
                  size={16}
                  className="text-faint group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition"
                />
              </div>
              <p className="text-muted text-sm leading-relaxed mb-4">{t(r.desc)}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {r.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
