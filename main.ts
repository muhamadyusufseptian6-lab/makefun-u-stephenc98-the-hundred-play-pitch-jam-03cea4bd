// The Hundred-Play Pitch Jam — one original game pitch, exactly four lines.
// Writes the pitch to <output>/entry.txt (default /output, the grader's mount;
// MAKEFUN_OUTPUT_DIR overrides it for local runs). Stdlib only, deterministic:
// the same pitch bytes on every run, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: THE LAST LOCKSMITH",
  "Hook: At 3 a.m., one-time doors appear in your building, and you are the only locksmith who can open one before it vanishes — every door you miss takes a yesterday with it.",
  "Core loop: In the first 30 seconds you sprint upstairs, pick a humming lock, and step into a stranger's yesterday — a kitchen, a wedding, a crime scene — with 60 seconds to take what keeps it alive.",
  "Why replay: Every night deals 7 new doors from 200 borrowed lives, the rooms remember what you took, and the last door is your own — it opens only after you have opened 99 strangers' doors, and your name is on its lock.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Self-check the kit gate before writing: UTF-8 text of 1-800 characters,
// exactly four lines. Fail loudly instead of shipping an invalid entry.
if (PITCH.length < 1 || PITCH.length > 800) {
  throw new Error(`pitch is ${PITCH.length} chars, outside the 1-800 gate`);
}
if (PITCH.split("\n").length !== 4) {
  throw new Error("pitch must be exactly four lines");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
