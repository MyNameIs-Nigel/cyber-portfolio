import type { SkillCategory } from "@/types";

/**
 * Skills as a ruled list: the category and its shell path in a fixed left
 * column, the items in two columns beside it. The left column matches the
 * date column in Education and Experience, so the page reads on one grid.
 */
export function SkillList({ categories }: { categories: SkillCategory[] }) {
  return (
    <dl className="divide-y divide-border border-t border-border">
      {categories.map((cat) => (
        <div key={cat.title} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <dt className="flex items-baseline justify-between gap-3 sm:block">
            <span className="block text-base font-medium leading-6 text-fg">{cat.title}</span>
            <span className="block font-mono text-xs text-muted sm:mt-1">
              <span className="text-accent-1">~</span>/{cat.path}
            </span>
          </dt>
          <dd>
            <ul className="grid gap-x-8 gap-y-1 text-sm leading-6 text-secondary sm:grid-cols-2">
              {cat.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
