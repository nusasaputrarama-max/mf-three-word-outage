// The Funniest Three-Word Production Outage Alert
// Writes exactly one line: a three-word production outage alert followed
// by a brief parenthetical reason, all within 140 characters.
//
// The joke is the one every on-call engineer has lived: the whole product
// is on fire, users are screaming, the pager will not stop -- and the
// public status page serenely reports that all systems are operational.
// The alert says the truth in three words; the parenthesis quotes the lie.
//
// Two beats, no setup wasted:
//   1. the alert  - total outage, stated as flatly as a pager title
//   2. the reason - the one system still up is the one denying it

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ALERT = "Everything Is Down";
const REASON = "status page says all systems operational";
const LINE = `${ALERT} (${REASON})`;

// The gate accepts 1 to 140 characters; the brief wants exactly three
// words before the parenthesis. Fail loudly rather than submit junk.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1..140`);
}
const wordsBeforeParen = LINE.slice(0, LINE.indexOf("(")).trim().split(/\s+/);
if (wordsBeforeParen.length !== 3) {
  throw new Error(
    `alert has ${wordsBeforeParen.length} words before the parenthesis, want exactly 3`,
  );
}
if (!LINE.endsWith(")")) {
  throw new Error("entry line must end with the parenthetical reason");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single line");
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
