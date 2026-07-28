import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-20">
      <Reveal>
        <div className="flex items-baseline gap-4 mb-3">
          <span className="mono text-sm text-faint">{index}</span>
          <span className="section-label">{label}</span>
          <span className="flex-1 h-px bg-border" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
