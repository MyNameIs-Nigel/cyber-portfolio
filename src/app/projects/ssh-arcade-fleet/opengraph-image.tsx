import { OG_CONTENT_TYPE, OG_SIZE, renderTerminalOgImage } from "@/components/og/OgTerminalCard";
import { FLEET_CONNECT, FLEET_TITLE } from "@/data/fleet";
import { FLEET_TAGS } from "@/data/fleetCaseStudy";
import type { Accent } from "@/types";

export const alt =
  "Terminal window running “ssh ssharcade.dev” above the title SSH Arcade: shipping a Go fleet through GitHub Actions to a disposable AWS EC2 host.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderTerminalOgImage({
    cwd: "~/projects/ssh-arcade-fleet",
    command: FLEET_CONNECT,
    title: "SSH Arcade",
    subtitle: `${FLEET_TITLE}.`,
    tags: FLEET_TAGS.slice(0, 6).map((label, i) => ({ label, accent: ((i % 4) + 1) as Accent })),
  });
}
