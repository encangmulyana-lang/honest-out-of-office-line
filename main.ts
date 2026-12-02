// The Honest Out-of-Office One-Liner — one-line entry.
//
// Writes one honest out-of-office line to /output/entry.txt for
// make.fun's The Honest Out-of-Office One-Liner bounty.
//
// Deterministic: no wall clock, no randomness, no network, and no
// files outside this repository. Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry is exactly 107 characters: inside the gate's 1-180 range.
// It is written with no trailing newline, so entry.txt holds the
// line alone and nothing else.
// Verified locally: two runs write byte-identical output.
const LINE = "I'm out of the office until Monday, ignoring emails with the same energy I use to ignore my gym membership.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf-8" });

// Revision: re-checked the line against the gate after the first local run — still inside the 1-180 range, output unchanged.
