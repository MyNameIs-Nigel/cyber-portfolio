import type { SkillCategory } from "@/types";

/** Shown as a ruled list on the home page, in this order. `path` is the shell path beside each title. */
export const skillCategories: SkillCategory[] = [
  {
    title: "Cloud & DevOps",
    path: "cloud",
    accent: 1,
    items: [
      "AWS (EC2, S3, RDS, IAM, VPC, Lambda, SSM)",
      "GitHub Actions with OIDC deploys to AWS",
      "Docker & GitHub Container Registry",
      "CloudFormation (infrastructure as code)",
      "GCP (Firebase, IAM, Vertex AI)",
      "Vercel & Cloudflare",
    ],
  },
  {
    title: "AI & Automation",
    path: "automation",
    accent: 2,
    items: [
      "n8n workflows, self-hosted",
      "LLM APIs through OpenRouter",
      "Local models with Ollama",
      "Claude Code & custom MCP servers",
      "Cursor",
    ],
  },
  {
    title: "Infrastructure & Systems",
    path: "infra",
    accent: 3,
    items: [
      "Proxmox VE (VMs & LXC containers)",
      "Linux (Debian/Ubuntu)",
      "Windows Server & Active Directory",
      "TrueNAS",
      "M365 & Exchange administration",
      "SQLite & Litestream",
    ],
  },
  {
    title: "Security",
    path: "security",
    accent: 4,
    items: [
      "Pull request security review",
      "CVE monitoring & patching",
      "Container hardening (non-root, read-only, dropped capabilities)",
      "Wireshark, Nmap, Security Onion",
      "Cloudflare Zero Trust",
    ],
  },
  {
    title: "Networking",
    path: "network",
    accent: 1,
    items: [
      "VLAN design & segmentation",
      "Cisco IOS",
      "Cloudflare DNS & Tunnels",
      "Fiber & fixed wireless (Tarana, Cambium, Ubiquiti)",
    ],
  },
  {
    title: "Languages & Scripting",
    path: "scripting",
    accent: 2,
    items: [
      "Go",
      "Python",
      "TypeScript & JavaScript",
      "Bash",
      "PowerShell (M365 & AD administration)",
      "C#",
    ],
  },
];
