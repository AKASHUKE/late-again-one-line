import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late again: the one-line excuse (limit: 160 chars).
// Craft note: bus, alarm, and shoe unionizing makes lateness a labor dispute, not a flaw.
const title = "Late Again";
const charLimit = 160;
const expectedChars = 116;
const line = "I'm late because my bus, my alarm, and my left shoe formed a union and negotiated a later start without inviting me.";

if (line.length > 160) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
if (!line.endsWith(".")) throw new Error("line must end with a period");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
if (line.length !== expectedChars) throw new Error(title + ": unexpected char count " + line.length);
if (!line.includes("formed a union")) throw new Error(title + ": excuse must keep the union");
if (line.length > charLimit) throw new Error(title + ": over the " + charLimit + "-char limit");
