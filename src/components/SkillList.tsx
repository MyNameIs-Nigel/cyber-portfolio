import type { Accent, SkillCategory } from "@/types";

const accentText: Record<Accent, string> = {
  1: "text-accent-1",
  2: "text-accent-2",
  3: "text-accent-3",
  4: "text-accent-4",
};

const accentBullet: Record<Accent, string> = {
  1: "bg-accent-1",
  2: "bg-accent-2",
  3: "bg-accent-3",
  4: "bg-accent-4",
};

/**
 * Skills as a ruled list: the category and its shell path in a fixed left
 * column, the items in two columns beside it. The left column matches the
 * date column in Education and Experience, so the page reads on one grid.
 * Each category keeps its own accent on the path and the bullets.
 */
export function SkillList({ categories }: { categories: SkillCategory[] }) {
  return (
    <dl className="divide-y divide-border border-t border-border">
      {categories.map((cat) => (
        <div key={cat.title} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
          <dt className="flex items-baseline justify-between gap-3 sm:block">
            <span className="block text-base font-medium leading-6 text-fg">{cat.title}</span>
            <span className={`block font-mono text-xs sm:mt-1 ${accentText[cat.accent]}`}>~/{cat.path}</span>
          </dt>
          <dd>
            <ul className="grid gap-x-8 gap-y-1 text-sm leading-6 text-secondary sm:grid-cols-2">
              {cat.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className={`mt-2.5 size-1 shrink-0 rounded-full ${accentBullet[cat.accent]}`} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
