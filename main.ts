import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `At 2 a.m. the screen is the only light in the room,
and your name is still sitting in the empty field.

I typed it once, the whole of it — the sorry,
the I miss you dressed up as a joke about the rain —
then watched the cursor blink and blink
and took it back one letter at a time,
like pulling a thread out of a sweater
until there was nothing left to hold.

The phone learned my thumbprint and my hesitation.
It keeps the draft the way a drawer keeps a letter
never posted: folded, smoothed, refolded,
the paper wearing thin where my fingers return.

Some nights I open it just to read the words
I almost sent, and they read like someone braver,
someone who knocked instead of standing in the hall
listening to your television through the door.

I will not send it. I know that now.
The message has become the room I live in —
the light left on, the chair pulled out,
the sentence waiting at the table for a guest
who will never sit down.
`;

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const TARGET = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
rmSync(TARGET, { force: true });
writeFileSync(TARGET, POEM, "utf8");

const written = readFileSync(TARGET, "utf8");
if (written !== POEM) {
  throw new Error("read-back mismatch: entry.txt does not match the poem");
}
if (written.length < 1 || written.length > 1000) {
  throw new Error(`entry length ${written.length} is outside the 1-1000 character gate`);
}
if (written.trim().length === 0) {
  throw new Error("entry is only whitespace and would fail the gate");
}
if (!written.endsWith("\n") || written.endsWith("\n\n")) {
  throw new Error("entry must end with exactly one trailing newline");
}
console.log(`wrote ${TARGET} (${written.length} characters)`);
