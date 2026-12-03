// One Line Only: The Late-for-Work Excuse Contest — make.fun entry.
// Writes one late-for-work excuse (1-120 chars) to entry.txt in the
// output directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from six candidates (meta-honesty lie-picking, old-lady
// reversal, shower-head houseplant, keys somewhere safe, spider
// negotiation, and this one). The winner puts the manager in the
// excuse: his own 8:00 "quick question" email took until 8:40 to
// answer. It names the lateness and the workplace, lands the twist
// in the time maths the reader does (quick = forty minutes), reads
// exactly like something said straight-faced at the office door
// with two concrete times selling it, stays one tight breath, and
// steers clear of traffic, alarms and flat tyres.
const ENTRY =
  "Sorry I'm late — your 8:00 'quick question' email took until 8:40 to answer.";

// Gate guard: the sealed scorer accepts 1-120 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120) {
  throw new Error(`entry length ${chars} outside gate 1-120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
