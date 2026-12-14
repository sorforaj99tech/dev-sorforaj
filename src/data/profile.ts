import type { FramedImage } from "./types";

export interface ProfileData {
  brandCode: string;
  name: string;
  handle: string;
  roleTitle: string;
  eyebrowStatus: string;
  headline: string;
  headlineHighlight: string;
  summary: string;
  portrait: FramedImage;
  metaCard: Array<{ label: string; value: string }>;
  statusStrip: Array<{ label: string; value: string }>;
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    workspaceImage: FramedImage;
    principles: Array<{ index: string; title: string; body: string }>;
  };
}

export const PROFILE: ProfileData = {
  brandCode: "SFJ // 01",
  name: "Sorforaj",
  handle: "@dev_sorforaj",
  roleTitle: "CT Builder, On-Chain Researcher & Product Operator",
  eyebrowStatus: "ACTIVE ON CRYPTO TWITTER · SHIPPING CONSUMER WEB3 TOOLS",
  headline: "Researching on-chain market structure. Shipping tools people actually use.",
  headlineHighlight: "tools people actually use",
  summary:
    "I spend my days split between Crypto Twitter signal filtering, testnet-to-mainnet product execution, and writing plain-English breakdowns of protocol mechanics. No token-pump theater—just legible interfaces, honest feedback loops, and verifiable work.",
  portrait: {
    src: "/images/portrait-hero.jpg",
    alt: "Portrait of Sorforaj holding a physical Bitcoin coin in front of a market chart display",
    code: "FIG.01 / PORTRAIT",
    caption: "Sorforaj — Builder & CT Researcher"
  },
  metaCard: [
    { label: "PRIMARY ARENA", value: "Crypto Twitter & EVM / Alt-L1s" },
    { label: "CURRENT BUILD", value: "Tactora (Arc Testnet)" },
    { label: "TIMEZONE", value: "UTC+06:00 (Dhaka)" },
    { label: "OPEN FOR", value: "Product Ops · Research · Early Testing" }
  ],
  statusStrip: [
    { label: "Current Focus", value: "Mobile DeFi UX & Market Structure" },
    { label: "Active Networks", value: "Ethereum · Base · Arc Testnet · Arbitrum" },
    { label: "Operating Mode", value: "Shipping + Weekly CT Dispatches" }
  ],
  about: {
    title: "Grounded in execution, skeptical of narrative theater.",
    lead:
      "Most crypto commentary splits into two extremes: dry academic papers nobody trades on, or loud engagement farming. I operate in the middle—testing live products, reading the contracts, and turning messy mechanics into clear mental models.",
    paragraphs: [
      "Over the past few years on Crypto Twitter, I have worked across the full early-stage loop: tearing down onboarding bottlenecks for testnet apps, tracking perpetual funding dislocations, and collaborating with founders on consumer-facing UX that survives real volatility.",
      "My rule of thumb is simple: if a protocol requires a 14-tweet thread just to explain how to submit a basic swap or check realized PnL, the product still has unfinished work. Good Web3 tooling feels obvious before you ever read the docs."
    ],
    workspaceImage: {
      src: "/images/workspace-editorial.jpg",
      alt: "Minimalist desk with laptop displaying candlestick chart, mechanical keyboard, and handwritten research notebook",
      code: "FIG.02 / WORKBENCH",
      caption: "Morning routine: chart structure, notebook specs, and testnet logs"
    },
    principles: [
      {
        index: "P-01",
        title: "Verify Before Amplifying",
        body: "Every thread or product claim starts with raw explorer data, contract state, or hands-on testnet transactions—never recycled screenshots."
      },
      {
        index: "P-02",
        title: "Legible Consumer UX",
        body: "Crypto users should not have to decode raw hex calldata or juggle four browser tabs just to understand risk, fees, and realized PnL."
      },
      {
        index: "P-03",
        title: "Signal-Dense Community Ops",
        body: "Strong communities come from structured bug bounties, transparent changelogs, and direct builder dialogue—not Discord grind quotas."
      }
    ]
  }
};
