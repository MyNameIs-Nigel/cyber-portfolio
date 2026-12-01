import type { ReactNode } from "react";

/*
 * Hierarchy comes from size and colour, not weight: every heading is 500.
 * Tracking stays at zero below display sizes.
 */
function headingClass(extra: string) {
  return `text-fg font-medium ${extra}`.trim();
}

export function H1({
  children,
  className = "",
  firstOnPage = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  firstOnPage?: boolean;
  id?: string;
}) {
  return (
    <h1 id={id} className={headingClass(`${firstOnPage ? "mb-4" : "mt-12 mb-4"} text-3xl leading-tight ${className}`)}>
      {children}
    </h1>
  );
}

export function H2({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <h2 id={id} className={headingClass(`mt-10 mb-4 text-2xl leading-tight ${className}`)}>
      {children}
    </h2>
  );
}

export function H3({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h3 className={headingClass(`mt-8 mb-2 text-lg leading-snug ${className}`)}>{children}</h3>;
}

export function H4({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h4 className={headingClass(`mt-6 mb-2 text-base leading-snug ${className}`)}>{children}</h4>;
}

export function Paragraph({ children, className = "", muted = false }: { children: ReactNode; className?: string; muted?: boolean }) {
  return (
    <p className={`mb-4 text-base leading-relaxed ${muted ? "text-secondary" : "text-fg"} ${className}`.trim()}>{children}</p>
  );
}
