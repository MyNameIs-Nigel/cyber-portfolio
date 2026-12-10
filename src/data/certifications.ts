import type { Certification } from "@/types";
import { profile } from "@/data/profile";

export const CREDLY_PROFILE_URL = "https://www.credly.com/users/nigeld-smith";

/** Earned certs first; undated study plans are never counted as credentials. */
export const certifications: Certification[] = [
  {
    name: "TCM Practical SOC Analyst Associate (PSAA)",
    issuer: "TCM Security",
    date: "Dec 2026",
    status: "earned",
    credentialUrl: "https://certified.tcm-sec.com/ba84c478-8e65-4cc4-87dc-39c05ad7b658",
  },
  { name: "CompTIA Security+", issuer: "CompTIA", date: "Jul 2026", status: "earned" },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Jul 2026",
    status: "earned",
  },
  { name: "CompTIA A+", issuer: "CompTIA", date: "May 2026", status: "earned" },
  {
    name: "ISC² Certified in Cybersecurity (CC)",
    issuer: "ISC²",
    date: "Aug 2025",
    status: "earned",
  },
  ...profile.certificationStudy.map((study): Certification => ({ ...study, status: "in-progress" })),
];

export const earnedCertifications = certifications.filter((c) => c.status === "earned");
