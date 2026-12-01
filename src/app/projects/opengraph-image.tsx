import { OG_CONTENT_TYPE, OG_SIZE, renderTerminalOgImage } from "@/components/og/OgTerminalCard";
import { projects } from "@/data/projects";
import type { Accent } from "@/types";

export const alt =
  "Terminal window listing Nigel Smith's projects: the SSH Arcade fleet's CI/CD pipeline and AWS infrastructure, self-hosted automation, and websites.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  const entries = ["ssh-arcade-fleet", ...projects.map((p) => p.slug)];
  return renderTerminalOgImage({
    cwd: "~/projects",
    command: "ls",
    title: "projects/",
    subtitle: "CI/CD pipelines, AWS infrastructure, self-hosted automation, and the websites built around them.",
    tags: entries.map((slug, i) => ({ label: `${slug}/`, accent: ((i % 4) + 1) as Accent })),
  });
}
