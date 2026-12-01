import type { ReactNode } from "react";

export function QuoteBlock({ children, attribution }: { children: ReactNode; attribution?: string }) {
  return (
    <blockquote className="border-l-2 border-accent-1/60 py-1 pl-5">
      <p className="text-base leading-relaxed text-secondary">{children}</p>
      {attribution ? <footer className="mt-3 font-mono text-xs text-muted">{attribution}</footer> : null}
    </blockquote>
  );
}
