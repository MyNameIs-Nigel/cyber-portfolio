import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OG_COLORS, OG_CONTENT_TYPE, OG_SIZE, loadOgFonts } from "@/components/og/OgTerminalCard";
import { interests } from "@/data/interests";
import { FIGURES } from "@/features/constellations/figures";
import type { InterestId } from "@/types";

/*
 * /about is a night sky, so its card is one too: a star chart of the four
 * hobby constellations, drawn from the same geometry as the page (figures.ts),
 * each in its interest's accent, labelled like an old atlas plate.
 */

export const alt =
  "A night-sky star chart with four constellations shaped like a camera, music notes, </> code brackets, and a coupe, beside the heading “A few things in my orbit.”";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const { width: W, height: H } = OG_SIZE;

/** Where each figure sits on the 1200×630 card. The left 580px is kept for the heading. */
const CHART: Record<InterestId, { x: number; y: number; scale: number; tilt: number }> = {
  photography: { x: 770, y: 150, scale: 0.85, tilt: -7 },
  music: { x: 1060, y: 225, scale: 0.8, tilt: 5 },
  coding: { x: 715, y: 440, scale: 0.8, tilt: -4 },
  cars: { x: 1010, y: 495, scale: 0.75, tilt: 4 },
};

/** Small deterministic PRNG so the background stars are the same on every build. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function backgroundStars() {
  const rand = mulberry32(20261201);
  const tints = ["#ffffff", "#ffffff", "#ffffff", "#cfe3ff", "#fff1d6"];
  return Array.from({ length: 320 }, () => {
    const big = rand() > 0.93;
    const x = rand() * W;
    const y = rand() * H;
    // Behind the heading, keep only faint dust so no star lands on a letter.
    const behindText = x < 600 && y > 120 && y < 500;
    return {
      x,
      y,
      r: big && !behindText ? 1.3 + rand() * 0.9 : 0.4 + rand() * 0.7,
      o: behindText ? 0.12 + rand() * 0.15 : big ? 0.65 + rand() * 0.3 : 0.18 + rand() * 0.4,
      fill: tints[Math.floor(rand() * tints.length)],
    };
  });
}

function placeFigure(id: InterestId) {
  const figure = FIGURES[id];
  const { x: cx, y: cy, scale, tilt } = CHART[id];
  const rad = (tilt * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const at = (x: number, y: number) => ({ x: cx + (x * cos - y * sin) * scale, y: cy + (x * sin + y * cos) * scale });
  const stars = figure.stars.map(([x, y, mag]) => ({ ...at(x, y), mag }));
  const rings = (figure.rings ?? []).map(({ star, r }) => ({ ...at(...(figure.stars[star].slice(0, 2) as [number, number])), r: r * scale }));
  const bottom = Math.max(...stars.map((s) => s.y), ...rings.map((r) => r.y + r.r));
  return { cx, bottom, stars, rings, lines: figure.lines };
}

function SkyChart() {
  const placed = interests.map((interest) => ({ interest, ...placeFigure(interest.id) }));
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04050b" />
          <stop offset="0.65" stopColor="#0a0e20" />
          <stop offset="1" stopColor="#141a36" />
        </linearGradient>
        <radialGradient id="milky" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#9fb4ff" stopOpacity="0.16" />
          <stop offset="0.55" stopColor="#7d8fd8" stopOpacity="0.06" />
          <stop offset="1" stopColor="#7d8fd8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="horizon" cx="0.5" cy="1" r="0.75">
          <stop offset="0" stopColor="#2a2f5c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2a2f5c" stopOpacity="0" />
        </radialGradient>
        {placed.map(({ interest }) => (
          <radialGradient key={interest.id} id={`halo-${interest.id}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={OG_COLORS.accent[interest.accent]} stopOpacity="0.55" />
            <stop offset="1" stopColor={OG_COLORS.accent[interest.accent]} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <rect width={W} height={H} fill="url(#sky)" />
      {/* The Milky Way: two soft bands rising from bottom left to top right. */}
      <ellipse cx="640" cy="330" rx="760" ry="150" fill="url(#milky)" transform="rotate(-24 640 330)" />
      <ellipse cx="700" cy="300" rx="520" ry="70" fill="url(#milky)" transform="rotate(-24 700 300)" />
      <rect width={W} height={H} fill="url(#horizon)" />

      {backgroundStars().map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.fill} fillOpacity={s.o} />
      ))}

      {placed.map(({ interest, stars, rings, lines }) => {
        const color = OG_COLORS.accent[interest.accent];
        return (
          <g key={interest.id}>
            {lines.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={stars[a].x}
                y1={stars[a].y}
                x2={stars[b].x}
                y2={stars[b].y}
                stroke={color}
                strokeOpacity="0.55"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ))}
            {rings.map((r, i) => (
              <circle key={i} cx={r.x} cy={r.y} r={r.r} fill="none" stroke={color} strokeOpacity="0.5" strokeWidth="1.6" />
            ))}
            {stars.map((s, i) => {
              const core = 1.4 + (5 - s.mag) * 0.75;
              return (
                <g key={i}>
                  <circle cx={s.x} cy={s.y} r={core * 4.5} fill={`url(#halo-${interest.id})`} />
                  <circle cx={s.x} cy={s.y} r={core} fill="#ffffff" />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export default async function Image() {
  const [fonts, interLight] = await Promise.all([
    loadOgFonts(),
    readFile(join(process.cwd(), "node_modules/@fontsource/inter/files/inter-latin-300-normal.woff")),
  ]);
  const placed = interests.map((interest) => ({ interest, ...placeFigure(interest.id) }));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Inter", color: OG_COLORS.fg }}>
        <SkyChart />

        {/* Atlas-style plate labels under each figure. */}
        {placed.map(({ interest, cx, bottom }) => (
          <div
            key={interest.id}
            style={{
              position: "absolute",
              left: cx - 160,
              top: bottom + 18,
              width: 320,
              display: "flex",
              justifyContent: "center",
              fontFamily: "JetBrains Mono",
              fontSize: 15,
              letterSpacing: "0.22em",
              color: OG_COLORS.accent[interest.accent],
            }}
          >
            {`${interest.numeral} · ${interest.constellation.toUpperCase()}`}
          </div>
        ))}

        <div style={{ position: "absolute", left: 80, top: 0, bottom: 0, width: 500, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 15, letterSpacing: "0.24em", color: "rgba(255,255,255,0.6)" }}>
            MORE ABOUT NIGEL · A FIELD GUIDE
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 76, fontWeight: 300, lineHeight: 1.04, letterSpacing: "-0.02em" }}>
            <span>A few things</span>
            <span>in my orbit.</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 30, fontSize: 25, color: OG_COLORS.secondary }}>
            {interests.map((interest, i) => (
              <span key={interest.id} style={{ display: "flex" }}>
                <span style={{ color: OG_COLORS.accent[interest.accent] }}>{interest.title}</span>
                {i < interests.length - 1 ? <span style={{ margin: "0 10px", color: OG_COLORS.muted }}>·</span> : null}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", marginTop: 56, fontFamily: "JetBrains Mono", fontSize: 21, color: "rgba(255,255,255,0.55)" }}>
            nigel-smith.dev/about
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [...fonts, { name: "Inter", data: interLight, weight: 300, style: "normal" }] },
  );
}
