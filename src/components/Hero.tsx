import Link from "next/link";
import { LiveClock } from "@/components/LiveClock";
import { IconArrowRight } from "@/components/icons";
import { profile } from "@/data/profile";

/**
 * One terminal session: `whoami` answered with Nigel's current role, his
 * availability, and the live time in Rexburg in the title bar. It stays static
 * so the first thing a visitor reads is a plain statement rather than a loop.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)]"
    >
      <div className="flex h-10 items-center gap-4 border-b border-border bg-band px-4">
        <span className="flex gap-2" aria-hidden>
          <span className="size-2.5 rounded-full bg-red-500/80" />
          <span className="size-2.5 rounded-full bg-accent-2/80" />
          <span className="size-2.5 rounded-full bg-accent-1/80" />
        </span>
        <span className="hidden font-mono text-xs text-muted sm:inline">nigel@rexburg: ~</span>
        <span className="ml-auto font-mono text-xs tabular-nums text-muted">
          {profile.location} · <LiveClock />
        </span>
      </div>

      <div className="p-6 sm:p-8">
        <p className="font-mono text-sm text-muted">
          <span className="text-accent-1">$</span> whoami
        </p>

        <h1
          id="hero-title"
          className="mt-4 font-mono text-4xl font-medium leading-none tracking-[-0.02em] text-fg sm:text-5xl"
        >
          <span aria-hidden>
            nigel<span className="text-muted">.</span>smith
          </span>
          <span className="sr-only">Nigel Smith</span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
          Security and infrastructure engineer at Fybercom, and a cybersecurity student at{" "}
          <span className="whitespace-nowrap">BYU&ndash;Idaho</span>
        </p>

        <p className="mt-8 flex items-start gap-2 text-sm leading-5 text-secondary">
          <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent-1" aria-hidden />
          Open to DevSecOps and automation work
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-fg px-5 text-sm font-medium text-bg transition-[background-color,transform] hover:bg-fg/90 active:scale-[0.98]"
          >
            View projects
            <IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-lg border border-border bg-raised px-5 text-sm font-medium text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] transition-[background-color,transform] hover:bg-border active:scale-[0.98]"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
