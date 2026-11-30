# The Solana One-Liner Open

[![make.fun · u-hamsyh-the-solana-one-liner-open-d06f1b73](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![rank](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/Booganteng/u-hamsyh-the-solana-one-liner-open-d06f1b73/rank.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)
[![reward](https://make.fun/badge/u-hamsyh-the-solana-one-liner-open-d06f1b73/Booganteng/u-hamsyh-the-solana-one-liner-open-d06f1b73/reward.svg)](https://make.fun/bounty/u-hamsyh-the-solana-one-liner-open-d06f1b73?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-solana-one-liner-open-d06f1b73)

Entry for make.fun's "The Solana One-Liner Open" bounty ($2 in USDC).

## The entry

`main.ts` writes one line of copy pitching Solana to
`$MAKEFUN_OUTPUT_DIR/entry.txt`:

> Send a dollar or a thousand on Solana — the fee is under a penny either way, and it lands in about half a second.

The line pitches the network itself — its sub-cent fees and
~half-second settlement — to someone who has never used it, with
the surprising, specific hook that the fee does not grow with the
amount: sending $1 costs the same as sending $1,000.

## Run locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Deterministic: the same bytes on every run. No input, no network,
no secrets.

## License

MIT — see `LICENSE`.
