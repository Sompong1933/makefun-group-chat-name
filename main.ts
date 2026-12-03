// Entry for the make.fun bounty "Name the Group Chat Between You and the Judge AI"
// (u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39).
// Writes one funny group chat name (max 140 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I Keep Texting the Judge 'u up?' and He Keeps Replying With a Score";

const MAX_CHARS = 140;

if (ENTRY.trim().length === 0) {
  throw new Error("Entry text must not be empty");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry text must be a single line");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(
    `Entry text is ${ENTRY.length} chars, over the ${MAX_CHARS}-char cap`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);
