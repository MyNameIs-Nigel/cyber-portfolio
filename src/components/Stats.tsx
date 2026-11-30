export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

/**
 * A ruled row of figures: one panel, hairlines between cells, every number in
 * the primary text colour. Two columns on phones, four from `sm` up.
 */
export function Stats({ items }: { items: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
      {items.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 bg-bg p-5">
          <dt className="text-sm leading-5 text-secondary">{stat.label}</dt>
          <dd className="font-mono text-3xl font-medium leading-none tabular-nums text-fg">
            {stat.prefix}
            {stat.value}
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
