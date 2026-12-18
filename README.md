# The Funniest Excuse for Missing a Meeting

[![make.fun · u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![rank](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/aangerk/missing-meeting-20261218/rank.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)
[![reward](https://make.fun/badge/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65/aangerk/missing-meeting-20261218/reward.svg)](https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65)

One English sentence, at most 20 words: the funniest excuse an
employee could actually say to their boss after completely forgetting
an important meeting. See the bounty:
https://make.fun/bounty/u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65

## The entry (81 characters, 16 words)

> Sorry boss, I rehearsed it so hard in the shower that my brain marked me present.

## Why this excuse

- **The preparation is the culprit:** instead of blaming traffic, an
  alarm, or a dog, the speaker did prepare — so hard that the
  rehearsal itself replaced the meeting in their head.
- **A clean twist on the last word:** "present" is roll-call language;
  the brain did not forget the meeting, it ticked the speaker off as
  attending and moved on.
- **Cause and effect in one breath:** "so hard … that my brain"
  makes the over-rehearsal produce the absence, with no filler adverbs
  slowing the punchline down.
- **Sayable out loud:** it opens with the apology a real employee
  would lead with ("Sorry boss") and stays in plain spoken words, no
  second sentence needed.
- **Relatable, not absurd:** everyone has rehearsed a conversation in
  the shower and felt strangely finished with it afterwards.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry fits the 1–150 character gate (81
characters, 82 with the trailing newline), is a single sentence of at
most 20 words (16), and contains every element the joke needs.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 81 characters (82 with the trailing newline, 82 bytes
  UTF-8), inside the 1–150 character gate, and 16 words, inside the
  20-word brief, as one sentence.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
