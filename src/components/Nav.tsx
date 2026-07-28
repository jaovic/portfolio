"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { ui } from "@/data/content";
import { useLang, useT } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const links = [
  { id: "about", label: ui.nav.about },
  { id: "expertise", label: ui.nav.expertise },
  { id: "experience", label: ui.nav.experience },
  { id: "work", label: ui.nav.work },
  { id: "contact", label: ui.nav.contact },
];

export default function Nav() {
  const t = useT();
  const { locale, toggle: toggleLang } = useLang();
  const { theme, toggle: toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[color:var(--bg)]/85 backdrop-blur border-b border-border"
          : "border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="mono text-sm font-semibold tracking-tight">
          <span className="text-accent">~/</span>joão
          <span className="text-accent">.dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-muted">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="link-underline hover:text-fg transition-colors">
                {t(l.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="mono text-xs px-2.5 py-1.5 rounded-md border border-border text-muted hover:text-fg hover:border-faint transition-colors"
          >
            {locale === "pt" ? "PT" : "EN"}
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-md border border-border text-muted hover:text-fg hover:border-faint transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="md:hidden p-2 rounded-md border border-border text-muted hover:text-fg transition-colors"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden bg-[color:var(--bg)]/95 backdrop-blur border-b border-border px-6 py-4 flex flex-col gap-4 text-sm text-muted">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block hover:text-fg transition-colors"
              >
                {t(l.label)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
