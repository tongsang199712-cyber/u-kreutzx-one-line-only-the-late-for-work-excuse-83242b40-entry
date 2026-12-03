// One Line Only: The Late-for-Work Excuse Contest
//
// The joke: the classic "my pet did it" excuse, escalated one step too
// far. A cat sitting on a keyboard is believable office small talk —
// until the punchline lands: the cat didn't just sit there, it emailed
// the speaker's resignation to the entire company. The speaker then had
// to stay home and unsend it, which is itself a second, even more
// absurd reason to be late. It is said straight-faced at the office
// door, names the lateness up front, and carries one concrete detail
// (the resignation email) that sells the whole thing.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE: string =
  "Sorry I'm late — my cat sat on my laptop, emailed my resignation to the whole company, and I stayed to unsend it.";

function main(): void {
  // Length gate: the kit's sealed scorer requires 1-120 characters.
  if (LINE.length < 1 || LINE.length > 120) {
    throw new Error(`Line length ${LINE.length} is outside the 1-120 gate`);
  }

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== LINE) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  console.log(`Verified: ${readBack.length} characters`);
  console.log(readBack);
}

main();
