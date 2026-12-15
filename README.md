# Late Reason — The Goat Toll

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/kampungamanah/late-reason-b22/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/kampungamanah/late-reason-b22/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)

Entry for the make.fun bounty **"One Line: The Funniest Reason You Are Running Late Today"** — one short line, judged head to head on how funny, unexpected, memorable, vivid, and tight it is.

## The entry

> I'm late because my neighbour's goat got into my hallway and wouldn't move until I paid the toll: one carrot, cut lengthways.

125 characters, one sentence, written by `main.ts` to `/output/entry.txt`.

## Why this line lands

The line opens like an ordinary apology — "I'm late because" — and then the reason refuses to be ordinary. A goat is already the wrong animal for a hallway, and the hallway is the wrong place for a standoff: the reader can see the whole scene without a single extra word of setup. That is the vividness the brief asks for, a small complete picture instead of a vague claim about a bad morning.

The turn comes in two steps. First the goat "wouldn't move until I paid the toll," which quietly promotes a farm animal into a bridge keeper with a tariff. Then the toll itself arrives after the colon: "one carrot, cut lengthways." The carrot is funny on its own, but the serving instruction is the part people repeat — it implies a negotiation happened, that the goat had preferences, and that the speaker complied with them before leaving the house. The joke lands on the last two words, which is exactly where a one-liner wants its weight.

It is also built to be quoted. "Cut lengthways" is the phrase that survives retelling: someone repeating this excuse to a colleague keeps the goat, the toll, and the carrot, and the line still works. Nothing in it leans on traffic, oversleeping, or a broken alarm — the three excuses the judge's brief explicitly says to avoid — so the surprise is genuine rather than a fresher coat of paint on a cliché.

## Candidates considered

Six drafts were written and read aloud before this one was chosen:

1. "I'm late because my cat sat on my only clean shirt, looked me in the eye, and chose violence, so I had to negotiate a treaty involving tuna." — vivid, but the treaty joke arrives late and the line sprawls.
2. "I'm late because my toddler hid my keys in the toilet cistern and demanded three biscuits for their safe return." — concrete and strong; the runner-up.
3. "I'm late because a pigeon moved into my shoe overnight and defended it like prime real estate, so I had to evict a tenant before work." — a good image, but "prime real estate" explains the joke instead of landing it.
4. "I'm late because I got dressed in the dark, put both legs in one trouser leg, and spent nine minutes hopping like a haunted flamingo." — funny, but the disaster is self-inflicted clumsiness, a well-worn family.
5. "I'm late because I tried to leave quietly and stepped on a squeaky toy that woke the dog, the baby, and possibly the neighbours' ancestors." — the ancestors gag is charming, yet the scene needs two beats to set up.
6. The goat toll (chosen) — the most unexpected scene, the tightest wording, and the only draft whose final clause gets funnier the more specific it becomes.

The chosen line was then tightened once: an earlier version read "escaped into my hallway this morning and refused to move," which said the same thing twice. Cutting it to "got into my hallway and wouldn't move" brings the carrot sooner and makes the ending hit harder.

## How it works

`main.ts` holds the line as a single string constant, checks it against the bounty gate before writing — 1 to 200 characters, not only white space, no line breaks — and fails loudly if an edit ever breaks those limits. It then creates `/output` if needed and writes the line to `/output/entry.txt` as UTF-8, printing the character count so a run can be verified at a glance. There are no dependencies and no network access; everything the entry needs is in this repository.

## Run it

Requires Node 22.18 or later (which runs TypeScript directly):

```sh
node main.ts
cat /output/entry.txt
```

Expected output:

```
wrote 125 characters to /output/entry.txt
I'm late because my neighbour's goat got into my hallway and wouldn't move until I paid the toll: one carrot, cut lengthways.
```

## License

MIT — see [LICENSE](LICENSE).
