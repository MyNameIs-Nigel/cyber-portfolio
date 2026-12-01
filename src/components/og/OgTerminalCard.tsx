import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Accent } from "@/types";

/*
 * Shared Open Graph art. Every card is 1200×630 (the 1.91:1 size Facebook,
 * LinkedIn, X, Slack, and Discord all render), PNG, dark, with the headline in
 * the middle 1056×530 so a platform that crops a few percent off the edges or
 * shows a small thumbnail still reads it. The look matches the home page hero:
 * one terminal window, a prompt, and a monospace headline.
 *
 * Satori (behind `ImageResponse`) reads TTF/OTF/WOFF but not WOFF2 or variable
 * fonts, so the static WOFF files come from @fontsource rather than the
 * variable JetBrains Mono the site itself loads.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

export const OG_COLORS = {
  bg: "#0b0d14",
  fg: "#eef0f5",
  secondary: "#a3a9b8",
  muted: "#7a8296",
  surface: "#11141c",
  band: "#0e1018",
  border: "#1f2330",
  accent: {
    1: "#22c55e",
    2: "#f97316",
    3: "#8b5cf6",
    4: "#38bdf8",
  } satisfies Record<Accent, string>,
} as const;

const fontFile = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

export async function loadOgFonts() {
  const [inter400, inter600, mono400, mono500] = await Promise.all([
    fontFile("inter", "inter-latin-400-normal.woff"),
    fontFile("inter", "inter-latin-600-normal.woff"),
    fontFile("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"),
    fontFile("jetbrains-mono", "jetbrains-mono-latin-500-normal.woff"),
  ]);
  return [
    { name: "Inter", data: inter400, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: inter600, weight: 600 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono400, weight: 400 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono500, weight: 500 as const, style: "normal" as const },
  ];
}

export interface OgTag {
  label: string;
  accent: Accent;
}

export interface OgTerminalCardProps {
  /** Working directory shown in the window title and the prompt, e.g. `~/projects`. */
  cwd: string;
  /** The command typed at the prompt. */
  command: string;
  /** Monospace headline. Keep it short: it is set at 72px. */
  title: string;
  /** One or two lines in Inter under the headline; `\n` forces a break. */
  subtitle: string;
  tags: OgTag[];
}

/** The site logo: a green prompt chevron and cursor on a black tile (src/app/icon.svg). */
function Logo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1080 1080">
      <rect width="1080" height="1080" rx="165.77" ry="165.77" fill="#000" />
      <path fill={OG_COLORS.accent[1]} d="M144.86,250.1l362.96,321.67-362.96,321.67-87.52-78.43,276.73-243.24L57.34,328.53l87.52-78.43Z" />
      <path fill={OG_COLORS.accent[1]} d="M507.82,893.45v-92.14h514.84v92.14H507.82Z" />
    </svg>
  );
}

function OgTerminalCard({ cwd, command, title, subtitle, tags }: OgTerminalCardProps) {
  const c = OG_COLORS;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 48,
        background: c.bg,
        backgroundImage: `radial-gradient(circle at 1px 1px, ${c.border} 1.5px, transparent 0)`,
        backgroundSize: "28px 28px",
        fontFamily: "Inter",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          borderRadius: 24,
          border: `2px solid ${c.border}`,
          background: c.surface,
          overflow: "hidden",
        }}
      >
        {/* Title bar, as in the home page hero. */}
        <div
          style={{
            height: 60,
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "0 28px",
            background: c.band,
            borderBottom: `2px solid ${c.border}`,
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {["#ef4444cc", `${c.accent[2]}cc`, `${c.accent[1]}cc`].map((color) => (
              <div key={color} style={{ width: 16, height: 16, borderRadius: 8, background: color }} />
            ))}
          </div>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, color: c.muted }}>{`nigel@rexburg: ${cwd}`}</div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
            <Logo size={30} />
            <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, color: c.secondary }}>nigel-smith.dev</div>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "44px 56px 48px" }}>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 26, color: c.muted }}>
            <span style={{ color: c.accent[1], marginRight: 16 }}>$</span>
            <span style={{ color: c.secondary }}>{command}</span>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontFamily: "JetBrains Mono",
              fontWeight: 500,
              fontSize: 72,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: c.fg,
            }}
          >
            {title}
          </div>

          <div style={{ display: "flex", marginTop: 20, maxWidth: 980, fontSize: 30, lineHeight: 1.3, color: c.secondary, whiteSpace: "pre-wrap" }}>
            {subtitle}
          </div>

          <div style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: 12 }}>
            {tags.map((tag) => (
              <div
                key={tag.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 16px",
                  borderRadius: 10,
                  border: `2px solid ${c.border}`,
                  background: c.band,
                  fontFamily: "JetBrains Mono",
                  fontSize: 20,
                  color: c.fg,
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: 5, background: c.accent[tag.accent] }} />
                {tag.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export async function renderTerminalOgImage(props: OgTerminalCardProps): Promise<ImageResponse> {
  return new ImageResponse(<OgTerminalCard {...props} />, { ...OG_SIZE, fonts: await loadOgFonts() });
}
