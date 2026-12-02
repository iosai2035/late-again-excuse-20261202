# Late Again: Funniest One-Line Excuse

[![make.fun](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/iosai2035/late-again-excuse-20261202/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/iosai2035/late-again-excuse-20261202/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

A zero-dependency TypeScript program that picks the funniest one-line excuse
for being late to work. It scores 18 original candidates against the judge's
five criteria — reads as a real excuse, earns its laugh in the words
themselves, keeps a straight face, uses a fresh premise, stays tight — and
writes only the winning line to `/output/entry.txt`.

The candidates avoid the overused tropes (alarm, traffic, dog) and instead
turn ordinary morning objects against the worker: the elevator, the badge
reader, the garage door, the bus driver, the coffee machine.

## The winning line

> My elevator stopped on every floor this morning, so I arrived as a guided tour of the building.

95 characters, top score 140 out of 150.

## Run it

```sh
node main.ts
```

Deterministic: no network, no randomness — the same winner every run.
The program prints the top three scorers, then writes only the winning line
to `/output/entry.txt`.
