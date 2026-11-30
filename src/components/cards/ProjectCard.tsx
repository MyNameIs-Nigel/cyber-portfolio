import Image from "next/image";
import Link from "next/link";
import type { ProjectCardProps } from "@/types";
import { LivePreview } from "@/components/projects/LivePreview";
import { IconArrowRight, IconArrowUpRight } from "@/components/icons";

export function ProjectCard({ title, description, tags, link, image, slug, preview }: ProjectCardProps) {
  const previewSlot =
    preview?.mode === "live" ? (
      <LivePreview url={preview.url} previewWidth={preview.previewWidth} fallbackImage={image} />
    ) : image ? (
      <div className="relative aspect-video w-full">
        <Image src={image} alt="" fill className="object-cover" sizes="768px" />
      </div>
    ) : null;

  // An internal page gets a forward arrow; an external site gets the out-of-site arrow.
  const arrowClass = "mt-1 size-4 shrink-0 text-muted transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-accent-1";
  const arrow = slug ? (
    <IconArrowRight className={arrowClass} />
  ) : link ? (
    <IconArrowUpRight className={arrowClass} />
  ) : null;

  const inner = (
    <>
      {previewSlot ? <div className="border-b border-border">{previewSlot}</div> : null}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-medium leading-snug text-fg">{title}</h3>
          {arrow}
        </div>
        <p className="mt-1 text-sm leading-relaxed text-secondary">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs" aria-label="Built with">
          {tags.map((tag) => (
            <li key={tag} className="rounded-md bg-accent-1/10 px-2 py-1 text-accent-1">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  const className =
    "group block overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent-1/40 hover:bg-raised";

  if (slug) {
    return (
      <Link href={`/projects/${slug}`} className={className}>
        {inner}
      </Link>
    );
  }

  if (link) {
    return (
      <Link href={link} className={className} target="_blank" rel="noopener noreferrer">
        {inner}
      </Link>
    );
  }

  return <div className={className}>{inner}</div>;
}
