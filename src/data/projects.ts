import type { ProjectStory } from "./types";

/**
 * Detailed Project Stories & Case Studies (static TypeScript data, no database required).
 */
export const PROJECTS: ProjectStory[] = [
  {
    id: "tactora",
    index: "01",
    title: "Tactora — Mobile Consumer Trading on Arc Testnet",
    status: "Active",
    category: "Product & UX",
    timeframe: "2026 — Present",
    stack: ["Arc Testnet", "tBTC / USDC", "Mobile DeFi", "Product Strategy"],
    image: {
      src: "/images/tactora-mobile.jpg",
      alt: "Tactora mobile trading interface displaying tBTC/USDC reference price, realized PL card, and Arc Testnet badge",
      code: "PRJ.01 / TACTORA.XYZ",
      caption: "Mobile execution flow on tactora.xyz — Arc Testnet environment"
    },
    secondaryImage: {
      src: "/images/tactora-brand.jpg",
      alt: "Tactora clean brand identity mark and wordmark",
      code: "PRJ.01B / IDENTITY",
      caption: "Tactora visual mark and typography system"
    },
    story: {
      context:
        "Early testnet traders on mobile frequently abandon sessions because desktop-first DEX interfaces hide reference pricing, bury pending transaction states, and force constant wallet tab-switching.",
      built:
        "Contributed to product positioning, mobile execution flow framing, and Arc Testnet user-testing loops for tactora.xyz—pairing a clean tBTC/USDC order view with immediate Realized PL and transaction status telemetry.",
      tradeoffs:
        "Cut dense orderbook depth charts from the primary mobile viewport in favor of a single reference price line, clear Buy/Sell triggers, and explicit Confirmed/Pending/Failed history rows.",
      outcome:
        "Created a sharper first-5-minute onboarding story for CT testers, making it obvious how mobile users track position PnL and verify testnet execution without desktop monitors."
    },
    links: [
      { label: "Live Site", href: "https://tactora.xyz", external: true },
      { label: "Case Brief", action: "open-modal" }
    ],
    deepDive: {
      architecture: [
        "Focused primary screen hierarchy around Reference Price, 24h High/Low/Volume, and direct Market Buy/Sell actions.",
        "Surfaced Realized PL and transaction confirmation states inline to reduce explorer-tab hopping during rapid testnet QA.",
        "Structured Arc Testnet faucet-to-first-swap onboarding prompts for CT community testers."
      ],
      metricsNote: "Active testnet build; exact user telemetry kept private until mainnet migration."
    }
  },
  {
    id: "funding-dispersion",
    index: "02",
    title: "Perp Funding & OI Dispersion Monitor",
    status: "Shipped",
    category: "Market Structure",
    timeframe: "2025 — 2026",
    stack: ["Hyperliquid", "Arbitrum", "TypeScript", "Market Mechanics"],
    image: {
      src: "/images/project-funding-monitor.jpg",
      alt: "Neo-brutalist dashboard showing perpetual funding rate spreads and open interest comparison across ETH, BTC, and SOL",
      code: "PRJ.02 / FUNDING MONITOR",
      caption: "Cross-venue 8h funding dispersion & OI imbalance terminal"
    },
    story: {
      context:
        "During volatile CT narrative rotations, single-venue funding snapshots mislead traders—an aggressive +0.08% 8h print on one perp DEX often reflects thin local liquidity rather than broad market leverage.",
      built:
        "Built a lightweight polling terminal that normalizes 1h/8h funding rates, open interest concentration, and spot-perp basis across major centralized and on-chain venues into one scannable matrix.",
      tradeoffs:
        "Rejected heavy charting libraries and 30-indicator overlays. Standardized everything into normalized basis-point tables and threshold alerts so regime shifts jump out in under five seconds.",
      outcome:
        "Used weekly as the backbone for CT market-structure dispatches, helping readers spot crowded consensus trades before liquidation cascades."
    },
    links: [
      { label: "Read Specs", action: "open-modal" },
      { label: "GitHub", href: "https://github.com/sorforaj99tech", external: true }
    ],
    deepDive: {
      architecture: [
        "Polls public REST/WebSocket funding endpoints on 60-second intervals with annualized APR normalization.",
        "Flags >2.5 standard deviation divergence between on-chain perp OI and spot orderbook depth.",
        "Exports clean CSV/Markdown snapshots directly for X thread charts and weekly research logs."
      ],
      metricsNote: "Personal research tooling maintained for internal analysis and public CT breakdowns."
    }
  },
  {
    id: "narrative-index",
    index: "03",
    title: "CT Signal vs. Mindshare Velocity Matrix",
    status: "Research",
    category: "CT Analytics",
    timeframe: "2025",
    stack: ["On-Chain Data", "GitHub Commits", "X / Farcaster", "Research"],
    image: {
      src: "/images/project-narrative-index.jpg",
      alt: "Editorial 2x2 matrix comparing on-chain developer activity against CT mindshare velocity across crypto sectors",
      code: "PRJ.03 / SIGNAL INDEX",
      caption: "Separating organic builder traction from coordinated CT mindshare"
    },
    story: {
      context:
        "Crypto Twitter rewards loud, coordinated narrative sprints, making it hard to tell whether a sector (restaking, consumer apps, perp DEXs) has genuine developer retention or purely mercenary engagement.",
      built:
        "Designed a quarterly 2x2 research framework mapping protocol GitHub/contract deployment cadence and non-incentivized active addresses against CT mention velocity.",
      tradeoffs:
        "Intentionally excluded raw follower counts and automated airdrop-farmer threads from the baseline index, accepting smaller sample sizes in exchange for higher signal purity.",
      outcome:
        "Published sector breakdowns that accurately flagged early fatigue in high-FDV incentive campaigns and highlighted quieter consumer UX teams gaining organic stickiness."
    },
    links: [
      { label: "Methodology", action: "open-modal" },
      { label: "CT Thread", href: "https://x.com/dev_sorforaj", external: true }
    ],
    deepDive: {
      architecture: [
        "Four-quadrant scoring model: Quiet Builders, Consensus Leaders, Overheated Hype, and Dormant Infra.",
        "Combines weekly unique contract deployers, gas-adjusted retention cohorts, and qualitative thread audits.",
        "Structured as a repeatable editorial template rather than an opaque black-box score."
      ],
      metricsNote: "Qualitative + quantitative research framework updated each market quarter."
    }
  },
  {
    id: "testnet-teardown",
    index: "04",
    title: "Testnet Onboarding & Faucet Friction Teardown",
    status: "Shipped",
    category: "UX Research",
    timeframe: "2025",
    stack: ["EVM Testnets", "UX Audits", "Community Ops", "Documentation"],
    image: {
      src: "/images/project-testnet-teardown.jpg",
      alt: "Four-step UX funnel teardown diagram covering Faucet Claim, RPC Switch, Gas Calibration, and First Tx",
      code: "PRJ.04 / FUNNEL AUDIT",
      caption: "Diagnostic breakdown of where first-time testnet users drop off"
    },
    story: {
      context:
        "Protocols spend months building testnet campaigns only to lose the majority of legitimate testers between clicking a launch tweet and confirming their first on-chain swap.",
      built:
        "Audited 12 live EVM and alt-L1 testnet onboarding flows step-by-step, documenting every RPC error, rate-limited faucet, and ambiguous signature prompt into an actionable founder checklist.",
      tradeoffs:
        "Focused strictly on the first 10 minutes of cold-start user experience instead of tokenomics or governance design, keeping recommendations immediately shippable by frontend teams.",
      outcome:
        "Adopted as a blueprint for community QA sprints—replacing vague 'broken testnet' Discord complaints with reproducible funnel steps and clear error-state copy."
    },
    links: [
      { label: "Audit Checklist", action: "open-modal" },
      { label: "Field Note", href: "#notes", external: false }
    ],
    deepDive: {
      architecture: [
        "Benchmarks four critical checkpoints: Faucet reliability, 1-click RPC injection, gas estimation clarity, and post-tx feedback.",
        "Includes copy-pasteable empty-state and failed-tx error patterns for Web3 frontend teams.",
        "Pairs QA session recordings with concise GitHub issue templates for rapid engineering triage."
      ],
      metricsNote: "Open teardown playbook used across community testing cohorts."
    }
  },
  {
    id: "approval-diff",
    index: "05",
    title: "Wallet Hygiene & Approval Diff Checker",
    status: "Active",
    category: "Security UX",
    timeframe: "2026",
    stack: ["Ethereum / Base", "Permit2", "Calldata Decoding", "Open Source"],
    image: {
      src: "/images/project-approval-diff.jpg",
      alt: "Split interface showing raw hex Permit2 calldata on the left and a plain-English approval summary on the right",
      code: "PRJ.05 / APPROVAL DIFF",
      caption: "Client-side Permit2 & ERC-20 allowance decoder before signing"
    },
    story: {
      context:
        "Blind-signing Permit2 signatures and unlimited token approvals remains one of the easiest ways active CT participants get drained during fast mints or unfamiliar DeFi integrations.",
      built:
        "Prototyped a zero-backend client-side decoder that translates ERC-20 approve and Permit2 typed-data payloads into plain-English diffs: exact spender verification, cap amount, and expiry window.",
      tradeoffs:
        "Avoided wallet-extension lock-in and cloud analytics; runs offline-capable pure ABI decoding in the browser so users can paste payloads without exposing addresses.",
      outcome:
        "Turned complex signature payloads into a 3-second sanity check and serves as an educational tool for onboarding newer CT contributors to safe opsec habits."
    },
    links: [
      { label: "Inspect Spec", action: "open-modal" },
      { label: "Repo", href: "https://github.com/sorforaj99tech", external: true }
    ],
    deepDive: {
      architecture: [
        "Decodes approve(address,uint256), increaseAllowance, and EIP-712 PermitSingle / PermitBatch structs.",
        "Highlights infinite MaxUint256 allowances and unverified spender contracts in high-contrast warning blocks.",
        "Zero external RPC tracking—strictly local ABI parsing."
      ],
      metricsNote: "Active open-source utility prototype under iterative refinement."
    }
  }
];
