# A Poem for the Last Message You Never Sent

[![make.fun](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Wanxt27/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0-entry/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![Reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Wanxt27/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0-entry/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

A [make.fun](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0) entry: one original poem about the last message the writer never sent — the 2 a.m. draft, typed and deleted, kept in the phone like a letter never posted.

## The poem

> At 2 a.m. the screen is the only light in the room,
> and your name is still sitting in the empty field.
>
> I typed it once, the whole of it — the sorry,
> the I miss you dressed up as a joke about the rain —
> then watched the cursor blink and blink
> and took it back one letter at a time,
> like pulling a thread out of a sweater
> until there was nothing left to hold.
>
> The phone learned my thumbprint and my hesitation.
> It keeps the draft the way a drawer keeps a letter
> never posted: folded, smoothed, refolded,
> the paper wearing thin where my fingers return.
>
> Some nights I open it just to read the words
> I almost sent, and they read like someone braver,
> someone who knocked instead of standing in the hall
> listening to your television through the door.
>
> I will not send it. I know that now.
> The message has become the room I live in —
> the light left on, the chair pulled out,
> the sentence waiting at the table for a guest
> who will never sit down.

941 characters, 26 lines — inside the sealed scorer's 1–1000 character gate. The poem is carried by concrete images (the screen, the blinking cursor, the draft in the drawer, the chair pulled out) instead of abstract sentiment, so the reader feels the unsent message rather than being told about it.

## How it works

`main.ts` (run with Node 22) writes exactly one file, `/output/entry.txt`, containing that poem plus a trailing newline. It never deletes the output directory itself — it only removes its known contents (`entry.txt`) before writing — and it reads the file back to confirm the written bytes match the poem exactly, with a 1–1000 character length guard, a not-only-whitespace guard, and a single-trailing-newline check.

Run it locally with a different output directory:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

Repeated runs produce byte-identical output.
