import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const apology = "I’m sorry.";
const confidence = "I was sure I’d fixed the alarm’s snooze-loop bug.";
const admission = "I only fixed the sunrise animation.";
const consequence = "You missed your 9:00 job interview;";
const turn = "the sunrise was right on time.";

const entry = [apology, confidence, admission, consequence, turn].join(" ");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
