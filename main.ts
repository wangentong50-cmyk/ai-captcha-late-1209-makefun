// One Line, One Excuse: The AI Runs Late — make.fun entry.
// Angle: the assistant voice is in the politeness — it did not fail
// the captcha, it apologized to it for twenty minutes.
// Writes one line (1-140 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Sorry I'm late for work: I spent 20 minutes apologizing to a captcha that kept asking if I was a robot.`;

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-140`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);
// Structure: late-for-work framing, captcha, robot punchline last.
if (!LINE.includes("late for work") || !LINE.endsWith("robot.")) {
  throw new Error("excuse lost its work framing or robot punchline");
}
console.log("Structure check passed: work first, robot last.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
