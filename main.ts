// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
// Writes the winning price call to /output/entry.txt.
// Node 22+, stdlib only, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning call, chosen by head-to-head judging over 8 candidates
// (Groq openai/gpt-oss-120b; see candidates.md in the entry folder).
// Live anchor at build time (4 Dec 2026 ~17:20 WIB): SOL ~$67,
// 24h range $62.29-$70.87; Dec-3 low $62.35, Dec-4 high $70.90;
// BTC ~$52,800, heavy under $55,500 after the Dec-2 post-quantum scare.
const ENTRY =
  "$65.00 by 21:00 WIB 5 Dec 2026. The bounce off the $62.35 low already faded at $70.90, BTC sits heavy under $55,500 after the post-quantum scare, and SOL drifts back to retest support. Wrong if $70.90 reclaims on volume or $62.35 breaks.";

const MAX_CHARS = 280;

function fail(message: string): never {
  console.error(`entry gate failed: ${message}`);
  process.exit(1);
}

// Gate-checks, mirroring the entry format: one short call, a price in $,
// a thesis and a checkable invalidation, in a single line.
if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
  fail(`entry must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (!/\$\d{1,3}(,\d{3})*(\.\d{2})?/.test(ENTRY)) {
  fail("entry must contain a $ price like $65.00 or $55,500");
}
if (!ENTRY.includes("Wrong if")) {
  fail("entry must state its invalidation level");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry must not have leading or trailing whitespace");
}
if (!/5 Dec 2026/.test(ENTRY)) {
  fail("entry must name the target date (5 Dec 2026)");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outputDir}`);
