import type { ExperienceItem, FramedImage } from "./types";

/**
 * Experience Ledger — Grounded, Realistic, Non-Fabricated History.
 *
 * CUSTOMIZATION NOTE:
 * Update `period`, `organization`, `role`, and `contributions` below
 * to match your exact personal timeline, handles, and partner teams.
 */
export const EXPERIENCE_META: {
  customizationNote: string;
  sidebarImage: FramedImage;
} = {
  customizationNote:
    "Editable ledger: dates, partner names, and scope tags live in src/data/experience.ts so exact personal milestones can be updated in one TypeScript file with zero database setup.",
  sidebarImage: {
    src: "/images/tactora-brand.jpg",
    alt: "Tactora identity system representing product and ecosystem collaboration",
    code: "EXP.01 / ECOSYSTEM",
    caption: "Recent product & brand alignment — Tactora on Arc Testnet"
  }
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "tactora-contributor",
    role: "Product & Ecosystem Contributor",
    organization: "Tactora (tactora.xyz) · Arc Testnet",
    period: "2026 — Present",
    type: "Product & Community Ops",
    summary:
      "Supporting early consumer trading product workflows, testnet user-onboarding clarity, and Crypto Twitter launch positioning on Arc Testnet.",
    contributions: [
      "Structured mobile trading UX feedback loops around reference pricing, realized PnL legibility, and failed/pending transaction states.",
      "Coordinated early tester onboarding guides and friction reports to shorten the path from faucet claim to first tBTC/USDC execution.",
      "Drafted grounded, non-hype product communication assets tailored for active CT traders and testnet explorers."
    ]
  },
  {
    id: "independent-ct-research",
    role: "Independent On-Chain Researcher & CT Writer",
    organization: "Self-Directed · X & Mirror",
    period: "2024 — Present",
    type: "Research & Media",
    summary:
      "Publishing long-form threads, market structure notes, and product teardowns focused on DeFi mechanics, perpetual funding regimes, and consumer Web3 UX.",
    contributions: [
      "Wrote reproducible teardowns comparing cross-venue funding rate dispersion, spot-perp basis, and incentive-driven liquidity decay.",
      "Built lightweight local scripts and browser utilities to verify on-chain claims before publishing commentary.",
      "Maintained an editorial standard centered on primary sources—block explorers, contract diffs, and direct product testing."
    ]
  },
  {
    id: "protocol-community-ops",
    role: "Community Operations & Testnet QA Lead",
    organization: "Early-Stage Web3 Teams (Contract / Freelance)",
    period: "2023 — 2025",
    type: "Operations & Growth",
    summary:
      "Worked alongside small engineering and growth teams during pre-mainnet phases to organize bug-triage workflows, documentation, and contributor retention.",
    contributions: [
      "Replaced high-noise chat channels with structured issue reproduction templates connecting community testers directly to frontend engineers.",
      "Audited testnet faucet, RPC, and wallet-connection flows across desktop and mobile browsers prior to public campaigns.",
      "Wrote plain-English changelogs, release notes, and opsec primers for newly onboarded protocol users."
    ]
  },
  {
    id: "digital-product-media",
    role: "Frontend Builder & Digital Content Operator",
    organization: "Independent Studio & Client Projects",
    period: "2021 — 2023",
    type: "Web Engineering & Media",
    summary:
      "Designed and shipped responsive web interfaces, editorial landing pages, and technical documentation systems prior to specializing full-time in crypto.",
    contributions: [
      "Built fast, accessible Next.js and TypeScript interfaces with strict attention to typography and information hierarchy.",
      "Developed repeatable content pipelines turning complex technical specifications into clear visual product stories."
    ]
  }
];
