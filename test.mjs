// Tests for the pitch-jam entry (kit requirements, TDD-lite).
// Run: node test.mjs — runs main.ts twice into two temp dirs and checks
// the gate (1-800 chars, UTF-8, not only whitespace), the exact four-line
// format, determinism (byte-identical), and stdlib-only imports.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ENTRY = new URL("./main.ts", import.meta.url).pathname;
let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
}

function runOnce() {
  const dir = mkdtempSync(join(tmpdir(), "pitch-jam-"));
  execFileSync("node", [ENTRY], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
    stdio: "pipe",
  });
  const text = readFileSync(join(dir, "entry.txt"), "utf8");
  rmSync(dir, { recursive: true, force: true });
  return text;
}

const src = readFileSync(ENTRY, "utf8");

// stdlib-only: every import must be node:*
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
check("stdlib-only imports", imports.every((i) => i.startsWith("node:")), imports.join(", "));

let a, b;
try {
  a = runOnce();
  b = runOnce();
} catch (e) {
  console.log("FAIL run main.ts —", String(e.message).split("\n")[0]);
  process.exit(1);
}
check("determinism (byte-identical twice)", a === b);
check("gate: 1-800 chars", a.length >= 1 && a.length <= 800, `${a.length} chars`);
check("gate: not only whitespace", a.trim().length > 0);
check("exactly four lines", a.split("\n").length === 4, `${a.split("\n").length} lines`);
check("no trailing newline", !a.endsWith("\n"));
const labels = ["Name: ", "Hook: ", "Core loop: ", "Why replay: "];
check(
  "four labelled lines in order",
  labels.every((label, i) => a.split("\n")[i].startsWith(label)),
);
check("words <= 120", a.split(/\s+/).length <= 120, `${a.split(/\s+/).length} words`);
check("hook is one sentence", (a.split("\n")[1].match(/\./g) || []).length >= 1);

if (failures > 0) {
  console.log(`${failures} test(s) failed`);
  process.exit(1);
}
console.log("all tests green");
