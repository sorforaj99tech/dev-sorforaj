import type { FieldDispatch } from "./types";

/**
 * CT Notes / Field Dispatches — Analytical essays & thread breakdowns.
 */
export const NOTES: FieldDispatch[] = [
  {
    id: "note-01",
    index: "D-01",
    date: "2026-12-08",
    readTime: "4 min read",
    topic: "Market Mechanics",
    title: "Funding Prints Lie When Orderbook Depth Is Thin",
    excerpt:
      "Why looking at a single perpetual venue's 8-hour funding rate without normalizing for spot depth and open interest concentration traps late momentum traders.",
    body: [
      "One of the most common mistakes on Crypto Twitter is screenshotting an extreme positive funding print on a single venue and calling it market-wide euphoria. In practice, funding dispersion across venues tells a much sharper story about where marginal leverage actually sits.",
      "When a mid-cap perp listing runs +0.06% per 8 hours on a thin orderbook while spot-perp basis stays muted on high-liquidity venues, you are usually looking at localized inventory imbalance rather than broad directional conviction. Market makers widen spreads, arbitrageurs hesitate due to cross-margin friction, and the rate stays pinned until one moderately sized market sell clears the book.",
      "Before taking a directional cue from funding, check three things in sequence: (1) open interest change relative to 24h spot volume, (2) whether basis is confirming across at least two independent venues, and (3) how quickly the rate mean-reverts after minor 2% spot pullbacks. Treat funding as a crowding thermometer, never a standalone entry trigger."
    ]
  },
  {
    id: "note-02",
    index: "D-02",
    date: "2026-11-24",
    readTime: "3 min read",
    topic: "UX Friction",
    title: "Why 80% of Testnet Users Churn Before Transaction #2",
    excerpt:
      "Announcements optimize for impressions; retention happens in the 90 seconds between connecting a wallet and understanding whether a swap actually settled.",
    body: [
      "Most testnet launches fail silently in the first two minutes. A user sees a clean announcement thread, clicks through on mobile or desktop, connects a wallet—and then hits a wall of silent failures: an empty faucet with vague rate-limit text, an unrecognized chain ID prompt, or a swap button that spins indefinitely after signing.",
      "When we audited mobile flows for consumer trading tools like Tactora on Arc Testnet, the biggest UX win wasn't adding more charts—it was making transaction state and realized PnL impossible to misread. Users forgive testnet latency when the interface clearly says 'Pending · Confirming on Arc Testnet' instead of freezing.",
      "If you are shipping a pre-mainnet app, test the cold-start path on a fresh wallet with zero gas every Friday. Fix the first broken error message before adding a single new feature."
    ]
  },
  {
    id: "note-03",
    index: "D-03",
    date: "2026-11-05",
    readTime: "5 min read",
    topic: "Narrative Cycles",
    title: "Attention Saturates Fast; Developer Retention Compounds Quietly",
    excerpt:
      "Separating short-lived CT mindshare sprints from infrastructure and consumer apps that keep users after the points multiplier disappears.",
    body: [
      "Crypto Twitter has a predictable compression cycle: an emerging thesis gets summarized into a crisp slogan, twenty accounts rephrase the same diagram within 48 hours, and by week three everyone assumes the trade is priced in. Meanwhile, actual protocol maturity moves on a 6-to-18 month clock.",
      "The edge in reading CT is noticing when mindshare diverges from product reality. Some of the strongest consumer apps look boring on the timeline for months because their builders are busy fixing settlement latency, fee abstraction, and mobile ergonomics instead of running daily engagement quests.",
      "A useful filter: mute every post that leads with 'massive announcement soon' and watch two boring metrics instead—repeat non-airdrop user retention and how often real traders mention using the product without a referral link attached."
    ]
  },
  {
    id: "note-04",
    index: "D-04",
    date: "2026-10-19",
    readTime: "3 min read",
    topic: "Builder Lessons",
    title: "Ship Small, Legible Tools Before Writing a Manifesto",
    excerpt:
      "A single-purpose calldata decoder or funding matrix earns more trust on CT than a 40-page litepaper promising to reinvent global liquidity.",
    body: [
      "Early builders often wait too long to ship because they think credibility requires launching an entire ecosystem on day one. On Crypto Twitter, credibility works in reverse: solve one concrete annoyance cleanly, put it in people's hands, and let the utility speak.",
      "Whether it is a lightweight Permit2 approval diff checker or a two-column funding spread table, small tools force intellectual honesty. Either the data is accurate and the interface saves someone 10 minutes, or it doesn't.",
      "Start with something sharp enough to fit on one screen. Once people rely on the small thing every week, they will actually listen when you build the bigger thing."
    ]
  },
  {
    id: "note-05",
    index: "D-05",
    date: "2026-09-28",
    readTime: "4 min read",
    topic: "Community Ops",
    title: "Feedback Loops Beat Discord Ticket Farms",
    excerpt:
      "How to structure early protocol communities around reproducible bug reports and honest product criticism rather than forced daily check-ins.",
    body: [
      "Inflated Discord member counts are a vanity metric that actively slows down early product teams. When 90% of channel volume is 'gm' spam and role-grinding, genuine bug reports and smart UX critiques get buried within minutes.",
      "The healthiest early communities I have worked with treat contributors like junior QA engineers and product peers: clear scope, reproducible bug templates, public triage boards, and direct credit in release notes when a tester catches an edge case.",
      "Fewer channels, sharper prompts, and visible shipping velocity will outlast any points-driven community campaign."
    ]
  }
];
