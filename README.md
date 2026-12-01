[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/calebakinjomo/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/calebakinjomo/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

# Funniest One-Line Programmer Horoscope

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7): one line, a star-sign forecast for a programmer, 1–159 characters.

## The entry

> Taurus: your persistence finally pays off this week — the test that has failed for a year will pass, the morning you delete it.

127 characters. The horoscope sounds real right up to the last few words: the test only "passes" because you deleted it.

## How it runs

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`. It enforces the gate itself — the text must be 1–159 characters, not only whitespace, and a single line — then reads the file back to verify the write.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
