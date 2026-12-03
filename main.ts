import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");

const entry = [
  "7-DAY DESK-BREAK PLAN \u2014 5 min/day, no equipment. At your desk, seated or standing. Move gently, never force a stretch; stop if anything hurts. Every day ends with 4 slow breaths (in 4, out 6).",
  "Mon 9:30 \u2014 Neck: slow ear-to-shoulder hold 15s each side x2; chin tucks x8. Eyes: look 20 ft away 20s.",
  "Tue 11:00 \u2014 Shoulders: roll shoulders back x10; squeeze shoulder blades 5s x8; arm circles x10 each way.",
  "Wed 13:00 \u2014 Back: seated twist, hold 15s each side x2; arch and round your back slowly x6.",
  "Thu 10:30 \u2014 Eyes + neck: 20-20-20 (every 20 min, look 20 ft away 20s); slow neck half-circles x5 each way.",
  "Fri 15:00 \u2014 Hips + legs: stand, march in place 30s; calf raises x12; seated knee lifts x10 each leg.",
  "Sat 11:00 \u2014 Posture: sit tall, shoulders down, feet flat; wall angels x8; chin tucks x8; stand tall 30s.",
  "Sun 16:00 \u2014 Full reset: repeat your favourite move from each day, 30s each; slow breathing 1 min.",
].join("\n");

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const lines = entry.split("\n");
for (const day of days) {
  const line = lines.find((l) => l.startsWith(day));
  if (!line) {
    throw new Error(`missing day: ${day}`);
  }
  if (!/\d/.test(line)) {
    throw new Error(`day ${day} has no hold/rep count — too vague`);
  }
  if (line.length > 200) {
    throw new Error(`day ${day} line too long: ${line.length} characters`);
  }
}

if (entry.trim().length === 0) {
  throw new Error("entry is empty");
}

if (entry.length > 1000) {
  throw new Error(`entry too long: ${entry.length} characters (limit 1000)`);
}

const required = ["breath", "Eyes", "Posture", "stop if anything hurts"];
for (const cue of required) {
  if (!entry.includes(cue)) {
    throw new Error(`missing required element: ${cue}`);
  }
}

if (entry.length < 1) {
  throw new Error("entry is empty");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");

console.log(`wrote ${entryPath} (${entry.length} characters, run from ${here})`);
