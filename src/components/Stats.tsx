import Link from "next/link";
import type { Accent } from "@/types";

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /**
   * Colours the figure. On a linked stat the figure stays in the primary text
   * colour and turns to the accent only on hover or focus.
   */
  accent?: Accent;
  /** Makes the whole cell a link to where the figure comes from. */
  href?: string;
}

const valueColor: Record<Accent, string> = {
  1: "text-accent-1",
  2: "text-accent-2",
  3: "text-accent-3",
  4: "text-accent-4",
};

const hoverColor: Record<Accent, string> = {
  1: "group-hover:text-accent-1 group-focus-within:text-accent-1",
  2: "group-hover:text-accent-2 group-focus-within:text-accent-2",
  3: "group-hover:text-accent-3 group-focus-within:text-accent-3",
  4: "group-hover:text-accent-4 group-focus-within:text-accent-4",
};

function figureColor(stat: Stat) {
  if (!stat.accent) return "text-fg";
  return stat.href ? `text-fg transition-colors ${hoverColor[stat.accent]}` : valueColor[stat.accent];
}

/**
 * A ruled row of figures: one panel, hairlines between cells, two columns on
 * phones and four from `sm` up. A stat with an `href` is a stretched link, so
 * the whole cell is the hover target.
 */
export function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
      {items.map((stat) => (
        <div
          key={stat.label}
          className={`flex flex-col-reverse justify-end gap-2 bg-bg p-5 ${stat.href ? "group relative" : ""}`}
        >
          <dt className="text-sm leading-5 text-secondary">
            {stat.href ? (
              <Link
                href={stat.href}
                className="outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-fg/40"
              >
                {stat.label}
              </Link>
            ) : (
              stat.label
            )}
          </dt>
          <dd className={`font-mono text-3xl font-medium leading-none tabular-nums ${figureColor(stat)}`}>
            {stat.prefix}
            {stat.value}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
