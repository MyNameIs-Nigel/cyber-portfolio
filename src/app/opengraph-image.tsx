import { OG_CONTENT_TYPE, OG_SIZE, renderTerminalOgImage } from "@/components/og/OgTerminalCard";
import { earnedCertifications } from "@/data/certifications";
import { FLEET_SERVICE_COUNT } from "@/data/fleet";
import { profile } from "@/data/profile";

export const alt =
  "Terminal window: whoami returns nigel.smith, a security and infrastructure engineer at Fybercom working on CI/CD, self-hosted infrastructure, and AI-assisted automation.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderTerminalOgImage({
    cwd: "~",
    command: "whoami",
    title: "nigel.smith",
    subtitle: "Security & infrastructure engineer at Fybercom.\nCI/CD, self-hosted infrastructure, and AI-assisted automation.",
    tags: [
      { label: `${FLEET_SERVICE_COUNT} Go services shipped`, accent: 1 },
      { label: `${earnedCertifications.length} certifications`, accent: 4 },
      { label: "14% AWS spend cut", accent: 3 },
      { label: profile.education.degree, accent: 2 },
    ],
  });
}
