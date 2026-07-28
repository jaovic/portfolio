"use client";

import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { ui, metrics, GITHUB_URL, LINKEDIN_URL } from "@/data/content";
import { useT } from "@/lib/i18n";

export default function Hero() {
  const t = useT();

  return (
    <section
      id="top"
      className="relative min-h-svh flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full blur-3xl"
        style={{ background: "var(--accent-soft)" }}
      />

      <div className="max-w-6xl mx-auto px-6 w-full relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-14 lg:gap-16 items-center">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 mono text-xs text-muted border border-border rounded-full px-3 py-1.5 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              {t(ui.hero.availability)}
            </div>

            <p className="mono text-sm text-accent mb-4">{t(ui.hero.kicker)}</p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
              João Vitor
              <span className="block text-muted mt-2 text-2xl sm:text-3xl md:text-4xl font-semibold">
                {t(ui.hero.role)}
              </span>
            </h1>

            <p className="text-muted text-lg max-w-xl leading-relaxed mb-9">
              {t(ui.hero.tagline)}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 bg-accent text-[color:var(--accent-fg)] font-medium px-6 py-3 rounded-lg hover:opacity-90 transition"
              >
                {t(ui.hero.cta_contact)}
                <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg text-fg hover:border-faint transition"
              >
                {t(ui.hero.cta_work)}
              </a>
              <div className="flex items-center gap-2 ml-1">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg border border-border text-muted hover:text-fg hover:border-faint transition"
                >
                  <Github size={18} />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg border border-border text-muted hover:text-fg hover:border-faint transition"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT — photo */}
          <div className="relative mx-auto lg:mx-0 w-[260px] sm:w-[300px]">
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-accent/50 rounded-xl" />
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-border bg-surface">
              <Image
                src="/foto-perfil.jpg"
                alt={t(ui.hero.photo_alt)}
                fill
                priority
                sizes="300px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* METRICS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-xl overflow-hidden mt-16">
          {metrics.map((m) => (
            <div key={m.value} className="bg-surface px-5 py-6">
              <div className="mono text-2xl md:text-3xl font-bold text-accent">
                {m.value}
              </div>
              <div className="text-sm text-muted mt-1">{t(m.label)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
