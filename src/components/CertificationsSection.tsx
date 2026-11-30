import Image from "next/image";
import Link from "next/link";
import { H2 } from "@/components/Typography";
import { IconArrowUpRight, IconBadgeCheck } from "@/components/icons";
import { CREDLY_PROFILE_URL, certifications } from "@/data/certifications";
import type { Certification } from "@/types";
import { profile } from "@/data/profile";

type Status = Certification["status"];

const statusLabel: Record<Status, string> = {
  earned: "Earned",
  "in-progress": "Studying",
};

/** Green for earned, orange for in progress: the same meaning the colours carry everywhere else. */
const statusColor: Record<Status, { dot: string; label: string }> = {
  earned: { dot: "bg-accent-1", label: "text-accent-1" },
  "in-progress": { dot: "bg-accent-2", label: "text-accent-2" },
};

export function CertificationsSection() {
  return (
    <section id="certifications">
      <H2>Certifications</H2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
        <figure className="m-0">
          <div className="relative mx-auto aspect-[5/7] w-40 overflow-hidden rounded-xl border border-border bg-surface sm:mx-0 sm:w-full">
            <Image
              src="/headshot.jpg"
              alt="Nigel Smith"
              fill
              className="object-cover"
              sizes="(max-width: 640px) 160px, 176px"
            />
          </div>
          <figcaption className="mt-3 text-center sm:text-left">
            <p className="text-sm font-medium text-fg">Nigel Smith</p>
            <p className="mt-1 text-xs leading-5 text-muted">{profile.education.degree} student, BYU&ndash;Idaho</p>
          </figcaption>
        </figure>

        <div className="self-start">
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex items-start justify-between gap-4 px-4 py-3">
                <span className="flex min-w-0 items-start gap-3">
                  <span className={`mt-2 size-2 shrink-0 rounded-full ${statusColor[cert.status].dot}`} aria-hidden />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-6 text-fg">{cert.name}</span>
                    <span className="block font-mono text-xs leading-5 text-muted">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </span>
                  </span>
                </span>
                <span className={`shrink-0 font-mono text-xs leading-6 ${statusColor[cert.status].label}`}>
                  {statusLabel[cert.status]}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href={CREDLY_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-accent-4/40 hover:bg-raised"
          >
            <IconBadgeCheck className="size-4 shrink-0 text-accent-4" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium leading-6 text-fg">Verify my badges on Credly</span>
              <span className="block truncate font-mono text-xs leading-5 text-muted">credly.com/users/nigeld-smith</span>
            </span>
            <IconArrowUpRight className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
