import { ConstellationSky } from "@/features/constellations/ConstellationSky";

export const metadata = {
  title: "Photography, Music, Coding & Cars",
  description: "Nigel Smith off the clock: photography, music, side projects, and cars, drawn as four constellations in a night sky you can explore.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Photography, Music, Coding & Cars — Nigel Smith's Portfolio",
    description: "Nigel Smith off the clock: photography, music, side projects, and cars, drawn as four constellations in a night sky you can explore.",
    siteName: "Nigel Smith's Portfolio",
    locale: "en_US",
    type: "website",
    url: "https://nigel-smith.dev/about",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function AboutPage() {
  return (
    <main>
      {/*
        Full-bleed and pinned: the sky scrolls under a fixed view, so it sits
        outside Container. It carries the page heading and the four hobbies.
      */}
      <ConstellationSky />
    </main>
  );
}
