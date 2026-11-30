import type { Accent } from "@/types";

const accentBullet: Record<Accent, string> = {
  1: "bg-accent-1",
  2: "bg-accent-2",
  3: "bg-accent-3",
  4: "bg-accent-4",
};

/** Bullets sit on the text's left edge and centre on the first line. Neutral unless an accent is asked for. */
export function AccentList({ accent, items }: { accent?: Accent; items: string[] }) {
  const bullet = accent ? accentBullet[accent] : "bg-muted";
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${bullet}`} aria-hidden />
          <span className="leading-relaxed text-fg">{item}</span>
        </li>
      ))}
    </ul>
  );
}
