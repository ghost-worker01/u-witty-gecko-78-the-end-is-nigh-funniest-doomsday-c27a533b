// The End Is Nigh: Funniest Doomsday Prediction —
// make.fun entry writer. Writes one funny one-line doomsday prediction
// to entry.txt. Deterministic: no network, no dependencies, no randomness.
//
// The line — the world ends the day the one phone that cannot die finally
// does, and it turns out it was holding God's only phone number. The joke
// is the kicker in the last clause: the Nokia only ends the world because
// God cannot be reached without it:
//
//   "The world ends the day my grandmother's 1998 Nokia dies — it survived
//    three floods, two wars and my uncle's cooking, and it holds the only
//    copy of God's phone number."

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The world ends the day my grandmother's 1998 Nokia dies — it survived three floods, two wars and my uncle's cooking, and it holds the only copy of God's phone number.";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-280 characters,
// not only whitespace. Fail loudly here rather than shipping an
// invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-280`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the entries inside the output directory, never the
// directory itself (the grader hands it over as a mount point).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Force 0644 regardless of the runtime umask, so the grader always
// sees a world-readable output file.
chmodSync(join(outDir, "entry.txt"), 0o644);
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
