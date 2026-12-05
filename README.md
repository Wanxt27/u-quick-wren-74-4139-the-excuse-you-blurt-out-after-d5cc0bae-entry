# The Excuse You Blurt Out After Wiping Production

[![make.fun · u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/Wanxt27/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae-entry/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/Wanxt27/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae-entry/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

Entry for the [The Excuse You Blurt Out After Wiping Production](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae) bounty on make.fun ($2, top 8).

## The excuse

> Quick question: if I restore from the 2019 backup, do we legally have to tell our users it's 2019 again?

One blurted line, 104 characters. It opens mid-panic with "Quick question:"
— a developer stalling while the room stares — then turns on the only
backup being from 2019: restoring it does not fix the disaster, it
time-travels every user back seven years, and the speaker's first worry is
the legal optics, not the data loss.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 104-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a one-line guard and a pinned
105-byte length.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/wren-out node main.ts
cat /tmp/wren-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
