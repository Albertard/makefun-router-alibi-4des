// The Router's Alibi — make.fun entry
// Writes exactly one funny line to /output/entry.txt: a single joke in the
// voice of a WiFi router explaining why it dropped the connection at the
// worst possible moment. The judge compares entries head to head and the
// funniest, freshest line in the router's own voice takes the reward.
//
// The line: "I didn't crash — I saw your search history and needed a minute."
// Why it wins: it opens as a denial ("I didn't crash") and then confesses
// something worse — the router has seen your search history and needs a
// minute to recover from it. The punch flips the blame: the outage is not
// a technical failure but a moral one, and the victim is the router. Every
// word earns its place (63 characters), the twist lands in the last three
// words, and the premise is fresh — routers are supposed to be dumb pipes,
// not witnesses with opinions about what you browse at 2 a.m.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "I didn't crash — I saw your search history and needed a minute.";

// Bounty length limit, named so the gate below reads as the rule it is.
const MIN_LINE_LENGTH = 1;
const MAX_LINE_LENGTH = 140;

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only
// whitespace, and exactly one line (a single excuse, no setup notes, no
// explanation). No trailing newline: the scorer counts every character in
// the file, so the file holds the line alone.
function validateLine(line: string): void {
  if (line.length < MIN_LINE_LENGTH || line.length > MAX_LINE_LENGTH) {
    throw new Error(`entry must be ${MIN_LINE_LENGTH}-${MAX_LINE_LENGTH} characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

validateLine(LINE);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${JSON.stringify(LINE)} to ${outPath}`);
