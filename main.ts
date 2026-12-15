// late-reason-b22 — entry for the make.fun bounty
// "One Line: The Funniest Reason You Are Running Late Today".
//
// The program writes one line to /output/entry.txt: the excuse,
// offered plainly as the reason the speaker is late. The scene is
// small and complete — a goat, a hallway, a toll — and the joke
// lands in the final clause, where the toll turns out to be a
// carrot with a serving instruction attached.

import { mkdirSync, writeFileSync } from "node:fs";

// Tightened after a read-aloud pass: "escaped ... this morning and
// refused" said the same thing twice, so it became "got ... and
// wouldn't move" — fewer words before the toll, and the carrot
// lands harder for arriving sooner.
const excuse =
  "I'm late because my neighbour's goat got into my hallway and wouldn't move until I paid the toll: one carrot, cut lengthways.";

// The bounty gate accepts UTF-8 text of 1 to 200 characters, not
// only white space. Guard every part of that contract here so a
// future edit to the line can never silently break the entry:
// fail loudly instead of writing an invalid file.
if (excuse.length === 0 || excuse.length > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
}
if (excuse.trim().length === 0) {
  throw new Error("excuse must not be only white space");
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");
console.log(`wrote ${excuse.length} characters to ${outputDir}/entry.txt`);
console.log(excuse);
