import type { Accent } from "@/types";

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Colours the figure. Without one it uses the primary text colour. */
  accent?: Accent;
}

const valueColor: Record<Accent, string> = {
  1: "text-accent-1",
  2: "text-accent-2",
  3: "text-accent-3",
  4: "text-accent-4",
};

/**
 * A ruled row of figures: one panel, hairlines between cells. The figures carry
 * the colour; the panel stays quiet. Two columns on phones, four from `sm` up.
 */
export function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
      {items.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 bg-bg p-5">
          <dt className="text-sm leading-5 text-secondary">{stat.label}</dt>
          <dd
            className={`font-mono text-3xl font-medium leading-none tabular-nums ${
              stat.accent ? valueColor[stat.accent] : "text-fg"
            }`}
          >
            {stat.prefix}
            {stat.value}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
