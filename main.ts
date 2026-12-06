// ETH Tomorrow: Sharpest Price Call Wins — entry program.
// Writes one ETH price call for tomorrow (Monday 7 December 2026):
// a concrete target, a market thesis with a specific mechanism, and
// a checkable invalidation level, to /output/entry.txt.
//
// Grounding (checked 6 December 2026, ~01:10 UTC, from Finnhub/Binance
// ETH/USDT and public market pages): ETH trades near $1,335, down
// 5.2% on the day after closing 5 December at $1,413. The weekend low
// was $1,243; three days earlier ETH opened 4 December at $1,614, so
// the slide is about 23% peak to trough. Sunday has already traded
// flat in a $1,327-$1,340 band above the $1,312 pivot, with the
// strongest composite support floor at $1,284 — the flat-consolidation
// thesis is already playing out in the tape. Bitcoin, the driver of
// the rout, sits near $43,168, under $45,000, on quantum-encryption
// fears after the NSA's 2-3 December post-quantum warning. The call:
// ETH closes Monday near $1,340 — flat consolidation, not a recovery
// and not a new low — because the flush exhausted forced sellers
// while no fresh bid exists to lift it back above $1,400.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "ETH closes Monday near $1,340, flat after the flush. Sunday already traded flat in a $1,327-$1,340 band above the $1,312 pivot, after the $1,243 weekend low exhausted forced sellers in a three-day slide from $1,614; with BTC pinned under $45,000 on quantum fears there is no fresh bid to lift ETH back above $1,400, so shorts cover into strength and sellers reload above that line. Wrong on a daily close above $1,430 or below $1,240.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed scorer only accepts 1-600 characters of UTF-8 text, not
// only white space, in /output/entry.txt. Validate before writing so
// a bad line fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 600) {
    throw new Error(
      `entry line must be 1-600 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
