"use client";

import { ui, GITHUB_URL } from "@/data/content";
import { useT } from "@/lib/i18n";

export default function Footer() {
  const t = useT();

  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-faint">
        <p className="mono">
          <span className="text-accent">$</span> João Vitor · 2026
        </p>
        <p>{t(ui.footer.built)}</p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mono hover:text-fg transition-colors"
        >
          github.com/jaovic
        </a>
      </div>
    </footer>
  );
}
