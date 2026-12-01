import type { Metadata } from "next";
import Link from "next/link";
import { AccentList } from "@/components/AccentList";
import { CertificationsSection } from "@/components/CertificationsSection";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { IconArrowRight } from "@/components/icons";
import { QuoteBlock } from "@/components/QuoteBlock";
import { SectionDivider } from "@/components/SectionDivider";
import { SkillList } from "@/components/SkillList";
import { Stats, type Stat } from "@/components/Stats";
import { Terminal } from "@/components/Terminal";
import { H2, Paragraph } from "@/components/Typography";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { earnedCertifications } from "@/data/certifications";
import { FLEET_SERVICE_COUNT } from "@/data/fleet";
import { profile, workHighlights } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { terminalHeaders, terminalInput, terminalRows, terminalTitle } from "@/data/terminal";

const HOME_TITLE = "Nigel Smith — Security & Infrastructure Engineer Portfolio";
const HOME_DESCRIPTION =
  "Security and infrastructure engineer Nigel Smith builds CI/CD pipelines, self-hosted infrastructure, and AI-assisted automation.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: "Nigel Smith's Portfolio",
    locale: "en_US",
    type: "website",
    url: "https://nigel-smith.dev",
  },
  twitter: { card: "summary_large_image" },
};

const heroStats: Stat[] = [
  { value: FLEET_SERVICE_COUNT, label: "Go services shipped through CI/CD", accent: 1, href: "/projects" },
  { value: earnedCertifications.length, label: "Certifications earned", accent: 4, href: "#certifications" },
  { value: 14, suffix: "%", label: "AWS spend cut at Roundsphere", accent: 3, href: "#experience" },
  { value: 3, suffix: "+", label: "Years in IT", accent: 2, href: "#experience" },
];

/** Small bullets for résumé detail: a neutral dot centred on the first 24px line. */
function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-secondary">
          <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Dates on the left in mono, the entry on the right, on the same 11rem grid as the skills list. */
const entryGrid = "grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-8";
const entryDate = "flex items-center gap-3 self-start font-mono text-xs leading-6 tabular-nums";

/**
 * A dated role's marker: green for the current role, a hollow ring for past ones.
 */
type EntryState = "current" | "past";

const entryMarker: Record<EntryState, { dot: string; date: string }> = {
  current: { dot: "bg-accent-1", date: "text-accent-1" },
  past: { dot: "border border-muted bg-bg", date: "text-muted" },
};

function EntryDate({ dates, state }: { dates: string; state: EntryState }) {
  const marker = entryMarker[state];
  return (
    <p className={`${entryDate} ${marker.date}`}>
      <span className={`relative size-2 shrink-0 rounded-full ${marker.dot}`} aria-hidden />
      {dates}
    </p>
  );
}

export default function HomePage() {
  return (
    <main>
      <Container className="pb-16 pt-12 sm:pt-16">
        <Hero />

        <div className="mt-4">
          <Stats items={heroStats} />
        </div>

        <section className="mt-16">
          <H2>About me</H2>
          <Paragraph>
            I&apos;m a cybersecurity student at BYU&ndash;Idaho and a security and infrastructure engineer at Fybercom, an internet provider in Idaho Falls. I started there on the support line, and I now review the development team&apos;s pull requests, keep our Proxmox VMs patched, and track the CVEs that affect them.
          </Paragraph>
          <Paragraph>
            Outside work I build the same way. My SSH arcade ships itself through GitHub Actions, my homelab runs on Proxmox, and a few n8n workflows hand the tedious parts of email and paperwork to language models. I&apos;m looking for work where security, CI/CD, and AI-assisted automation meet.
          </Paragraph>

          <div className="mt-8">
            <QuoteBlock attribution="— Brené Brown, 2015">
              &ldquo;Integrity is choosing courage over comfort; choosing what is right over what is fun, fast, or easy; and choosing to practice our values rather than simply professing them.&rdquo;
            </QuoteBlock>
          </div>
        </section>

        <SectionDivider />

        <section>
          <H2>Skills &amp; expertise</H2>
          <SkillList categories={skillCategories} />
        </section>

        <SectionDivider />

        <section>
          <H2>Education</H2>
          <h3 className="text-base font-medium text-fg">{profile.education.school}</h3>
          <div className={`mt-3 ${entryGrid}`}>
            <p className="font-mono text-xs leading-6 tabular-nums text-muted">{profile.education.graduation}</p>
            <div>
              <p className="text-sm font-medium leading-6 text-fg">{profile.education.degree}</p>
              <p className="mt-1 text-sm leading-6 text-secondary">
                Coursework: {profile.education.coursework.join(", ")}
              </p>
            </div>
          </div>
        </section>

        <section id="experience" className="mt-12 scroll-mt-20">
          <H2>Experience</H2>
          <div className="space-y-10">
            {profile.experience.map((job) => (
              <article key={job.company}>
                <h3 className="text-base font-medium text-fg">
                  {job.company} <span className="font-normal text-muted">· {job.location}</span>
                </h3>
                <ol className="mt-3">
                  {job.roles.map((role, i) => {
                    const hasNext = i < job.roles.length - 1;
                    return (
                      <li key={role.title} className={`relative ${entryGrid} ${hasNext ? "pb-6" : ""}`}>
                        {/* A promotion reads as one branch: a rail from this role's marker down to the next. */}
                        {hasNext ? (
                          <span
                            className="absolute -bottom-3 left-1 top-3 hidden w-px -translate-x-1/2 bg-accent-1/30 sm:block"
                            aria-hidden
                          />
                        ) : null}
                        <EntryDate dates={role.dates} state={role.dates.endsWith("Present") ? "current" : "past"} />
                        <div>
                          <p className="text-sm font-medium leading-6 text-fg">{role.title}</p>
                          <DetailList items={role.bullets} />
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </article>
            ))}
          </div>
        </section>

        <SectionDivider />

        <CertificationsSection />

        <SectionDivider />

        <section>
          <H2>Work I&apos;m proud of</H2>
          <AccentList accent={4} items={workHighlights} />
        </section>

        <SectionDivider />

        <section id="projects">
          <H2>Featured web apps</H2>
          <div className="grid grid-cols-1 gap-4">
            {projects.slice(0, 2).map((p) => (
              <ProjectCard key={p.slug} {...p} />
            ))}
          </div>
          <Link
            href="/projects"
            className="group mt-4 inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-fg"
          >
            All projects
            <IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </section>

        <SectionDivider />

        <Terminal
          title={terminalTitle}
          columnHeaders={terminalHeaders}
          rows={terminalRows}
          input={terminalInput}
          mobileHiddenColumns={[0, 3]}
        />
      </Container>
    </main>
  );
}
