import { ConstellationSky } from "@/features/constellations/ConstellationSky";

export const metadata = {
  title: "About",
  description: "Nigel Smith's photography, music, side projects, and other interests.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Nigel Smith's Portfolio",
    description: "Nigel Smith's photography, music, side projects, and other interests.",
    siteName: "Nigel Smith's Portfolio",
    locale: "en_US",
    type: "website",
    url: "https://nigel-smith.dev/about",
    images: [
      {
        url: "/opengraph.png",
        width: 1200,
        height: 630,
      },
    ],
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
