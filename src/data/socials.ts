import type { SocialChannel } from "./types";

export const SOCIALS: {
  email: string;
  primaryDmUrl: string;
  primaryDmLabel: string;
  availabilityNote: string;
  channels: SocialChannel[];
} = {
  email: "hello@sorforaj.xyz",
  primaryDmUrl: "https://x.com/sorforaj",
  primaryDmLabel: "DM / X",
  availabilityNote:
    "Best reached via X DMs or Telegram for product feedback, early testnet QA sprints, on-chain research collaborations, and builder conversations.",
  channels: [
    {
      platform: "X (Twitter)",
      handle: "@sorforaj",
      description: "Daily market structure notes, threads & shipped updates",
      href: "https://x.com/sorforaj",
      badge: "Primary"
    },
    {
      platform: "Telegram",
      handle: "@sorforaj",
      description: "Direct builder & operator coordination",
      href: "https://t.me/sorforaj",
      badge: "Fastest"
    },
    {
      platform: "GitHub",
      handle: "github.com/sorforaj99tech",
      description: "Research scripts, lightweight Web3 utilities & UI prototypes",
      href: "https://github.com/sorforaj99tech",
      badge: "Code"
    },
    {
      platform: "Farcaster",
      handle: "@sorforaj",
      description: "On-chain product logs & builder channel dispatches",
      href: "https://warpcast.com",
      badge: "Social"
    },
    {
      platform: "Mirror / Substack",
      handle: "sorforaj.mirror.xyz",
      description: "Long-form protocol teardowns & thesis essays",
      href: "https://mirror.xyz",
      badge: "Essays"
    },
    {
      platform: "Tactora",
      handle: "tactora.xyz",
      description: "Active consumer trading build on Arc Testnet",
      href: "https://tactora.xyz",
      badge: "Product"
    }
  ]
};
