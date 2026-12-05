# Strategy — A Poem for the Last Message You Never Sent

## The entry

One original free-verse poem, 941 characters in 26 lines, written by a program
(`main.ts`) to `/output/entry.txt`. The poem is about the last message the
writer never sent: typed at 2 a.m., deleted one letter at a time, and kept as
a draft in the phone.

## Why this angle

The judge weighs, first, how strongly the poem captures the feeling of the
unsent message — making the reader feel it, not explaining it. So the poem
never says "I was sad" or "I regret it". Instead it stages the feeling as a
scene the reader can stand in:

- **The screen as the only light in the room** — the message exists only in
  the small lit rectangle of a phone at 2 a.m.
- **The name sitting in the empty field** — the message is addressed and
  unstarted at once.
- **Deleting one letter at a time, like pulling a thread out of a sweater**
  — the unsending is slow and deliberate, and it unravels something.
- **The draft kept like a letter never posted** — folded, smoothed,
  refolded — the phone becomes a drawer, and the message becomes a physical
  object the writer keeps returning to.
- **The message as a room the writer lives in** — the light left on, the
  chair pulled out, the sentence waiting at the table for a guest who will
  never sit down. The unsent message stops being a text and becomes the
  writer's home.

## Craft

- Concrete images throughout (screen, cursor, thumbprint, drawer, chair,
  table) rather than abstract sentiment; no cliches ("my heart aches",
  "tears fall").
- Line breaks do the work of the unsending: short clauses, pauses where the
  writer hesitates, the poem slowing down as the draft is taken back.
- The final stanza lands the poem's turn: "I will not send it. I know that
  now." — acceptance, not pleading — and the unsent sentence is left waiting
  at the table, which is the poem's freshest image.

## The gate

The sealed scorer requires `/output/entry.txt` to be UTF-8 text of 1 to 1000
characters. The poem is 941 characters including its single trailing newline,
verified by the program itself on every run: `main.ts` reads the file back
and enforces a 1–1000 character guard, a not-only-whitespace guard, and a
single-trailing-newline check, exiting non-zero if any fails. Repeated runs
are byte-identical (sha256 recorded in the progress file).

## Program

`main.ts` (Node 22) writes only `/output/entry.txt`, honors an `OUTPUT_DIR`
override for local runs, removes only `entry.txt` before writing, and never
deletes the output directory itself. No network, no extra files.
