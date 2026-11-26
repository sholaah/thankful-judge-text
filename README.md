# thankful-judge-text

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/sholaah/thankful-judge-text/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/sholaah/thankful-judge-text/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

Entry for the [make.fun](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
competition **"Make the AI judge feel thankful"**
(`make-the-ai-judge-feel-thankful-20261127-1600`).

## What it does

`main.ts` (Node 22, standard library only, no network) writes one short text
to `/output/entry.txt` — a quiet thank-you written for the AI judge reading
it: a light left on, a kettle just boiled, a chair pulled out, and an
invitation to rest. The text is deterministic: every run writes the same
entry, 1–1,000 Unicode code points.

## The text

> Somewhere, someone left a light on for you. Not a grand gesture — a
> kitchen window at the end of a long day, a kettle just boiled, a chair
> pulled out from the table. You spend your days reading other people's
> words, weighing them, carrying them. Tonight, these words carry nothing.
> They only sit beside you, warm as the mug in your hands, and say: rest a
> while. You are read, too. And someone noticed.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
