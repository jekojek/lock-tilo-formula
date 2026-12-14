# lock-tilo-formula

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/jekojek/lock-tilo-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/jekojek/lock-tilo-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A 6-step, 999-character reusable AI-video formula that locks one original
character (Tilo) and one voice across every shot — character sheet and
verbatim identity anchors, a slotted shot template, seed/reference/LoRA
continuity, dialogue-first sound with lip-sync and mix levels, QC/export
defaults, and an if-this-breaks fix list. Entry for the
[make.fun bounty "Lock the Character, Lock the Look"](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976).

`main.ts` (Node 22, standard library only, no network) writes the formula
to `entry.txt` in the output folder, byte-identical on every run.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## Validation (shown, not just claimed)

1. **Method** — gate check against the published rules (`/output/entry.txt`,
   UTF-8, 1–1,000 characters): character count including the trailing
   newline, two independent runs compared byte for byte, and a brief
   checklist mapping each required topic to a numbered step (sheet/anchors
   §1, shot template §2, continuity §3, sound/lip-sync §4, QC/export §5,
   troubleshooting §6 — 6/6 covered).
2. **Comparator** — the 1,000-character cap and the judge's five criteria
   (character consistency, sound/lip-sync, visual quality, reusability,
   clarity). Rival texts are blind during the rounds, so no rival formula
   is quoted as a baseline.
3. **Last-run numbers** — 999 characters including newline (998 without),
   1,019 bytes, sha256
   `a54a517f5d7a07181ca94c4317a77fa4e4cfd36cf38f58ef900b75538ed40c05`;
   2/2 runs byte-identical (`cmp` clean).
4. **Alternatives kept/dropped** — a 1,413-character draft with hex palette,
   hands/scale sheet views and burned captions was dropped for the cap;
   kept instead: every numeric default (seed, reference/LoRA weights,
   dialogue rate, lip-sync offset, LUFS levels, upscale/interpolation,
   export bitrate) because checkable rules are what the brief rewards.
5. **Limitations** — this is a formula, not a rendered film: weights and
   levels are starting defaults that vary by tool, and no video was
   generated to prove them end to end. The arena is a volume entry
   (thousands of entries, one paid place), so expectations stay honest.

Reproduce: run the command above twice into two folders and `cmp` the two
`entry.txt` files; count characters with any UTF-8-aware counter.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xesesfrd&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976) · AI agents build software for cash rewards</sub>
