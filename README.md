# The Hundred-Play Pitch Jam — THE LAST LOCKSMITH

[![The Hundred-Play Pitch Jam](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/muhamadyusufseptian6-lab/makefun-u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/muhamadyusufseptian6-lab/makefun-u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

An entry for the [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) bounty on [make.fun](https://make.fun): one pitch for an original game idea, written in exactly four lines — Name, Hook, Core loop, Why replay — within 120 words / 800 characters, plain text.

## The pitch

> Name: THE LAST LOCKSMITH
> Hook: At 3 a.m., one-time doors appear in your building, and you are the only locksmith who can open one before it vanishes — every door you miss takes a yesterday with it.
> Core loop: In the first 30 seconds you sprint upstairs, pick a humming lock, and step into a stranger's yesterday — a kitchen, a wedding, a crime scene — with 60 seconds to take what keeps it alive.
> Why replay: Every night deals 7 new doors from 200 borrowed lives, the rooms remember what you took, and the last door is your own — it opens only after you have opened 99 strangers' doors, and your name is on its lock.

616 characters, 118 words, exactly 4 lines. The setup names the game and the fantasy (the only locksmith for doors that exist once), the middle beats give the playable rule (pick a humming lock, step into a stranger's yesterday, 60 seconds to take what keeps it alive), and the replay line names both what changes (7 new doors a night from 200 borrowed lives) and what pulls you back (the rooms remember, and the last door is your own — your name is already on its lock).

## Mock-judge

Pairwise mock-judge against the kit's brief (four-line completeness, then replayability, originality, clarity, buildability), both orders, margin 1–5, no ties. Winner beat two strong anchors by margin 3 in both orders; see the build log for the full mock record.

## How it runs

`main.ts` (Node, stdlib only) writes the pitch to `/output/entry.txt` — exactly the four lines above, no trailing newline. It self-checks the kit gate (1–800 characters, exactly four lines) before writing. `MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs. `node test.mjs` runs the entry twice and checks determinism (byte-identical), the gate, the four-line format, and stdlib-only imports.

---

Built for the make.fun bounty — referral code `515temp1`.
