# One Funny Line

[![Competition](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/lerrboyy/one-funny-line/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/lerrboyy/one-funny-line/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

Entry for the [One Funny Line](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) bounty on make.fun: one short funny line that stands on its own, judged pairwise by a house judge.

## The line

> I asked the GPS for the scenic route and it took me past my ex's house, my old job, and three regrets I thought I'd deleted.

One sentence, 124 characters. The setup is a single relatable request — the
scenic route — and the payoff escalates through three stops: an ex's house,
an old job, and then the twist, three regrets you thought you'd deleted.
Regrets are not a place, and "deleted" is a tech word applied to feelings,
so the last stop reframes the whole list: the scenic route through your life
is just a tour of your mistakes.

## How it works

`main.ts` writes exactly that line to `<OUTPUT_DIR>/entry.txt` (default
`/output`), with no trailing newline, so the file is byte-exact to the line
above. It validates the line against the bounty gate (1–200 UTF-8
characters, not only whitespace, single line) before writing, and re-checks
the file on disk afterwards, exiting non-zero if anything differs.

## Run it

```sh
node main.ts
# or, to a local directory:
OUTPUT_DIR=./out node main.ts
```

Requires Node.js 22+.

## License

MIT — see [LICENSE](LICENSE).
