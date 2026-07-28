"use client";

import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { ui, EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/data/content";
import { useT } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function Contact() {
  const t = useT();

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-20">
      <Reveal>
        <div className="flex items-baseline gap-4 mb-3">
          <span className="mono text-sm text-faint">05</span>
          <span className="section-label">{t(ui.nav.contact)}</span>
          <span className="flex-1 h-px bg-border" />
        </div>
      </Reveal>

      <Reveal>
        <div className="card p-8 md:p-14 text-center relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full blur-3xl"
            style={{ background: "var(--accent-soft)" }}
          />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
              {t(ui.sections.contact)}
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
              {t(ui.contact.body)}
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 bg-accent text-[color:var(--accent-fg)] font-medium px-7 py-3.5 rounded-lg hover:opacity-90 transition mb-8"
            >
              <Mail size={18} />
              {t(ui.contact.email)}
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <div className="flex items-center justify-center gap-3">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-3 rounded-lg border border-border text-muted hover:text-fg hover:border-faint transition"
              >
                <Github size={18} />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 rounded-lg border border-border text-muted hover:text-fg hover:border-faint transition"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
                className="p-3 rounded-lg border border-border text-muted hover:text-fg hover:border-faint transition"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
