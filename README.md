# tiny-rle

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/akuntestinger/tiny-rle/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/akuntestinger/tiny-rle/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Shortest Node 22 run-length encoder for the make.fun bounty "Tiny RLE: Shortest Node 22 Run-Length Encoder Wins". Reads the only file in `/input`: the first line is `T`, then exactly the next `T` lines. Each line is run-length encoded — every maximal run of one character becomes its length followed by the character — and the encoded lines are written to `/output/<id>.out`. Runs never cross lines, because the encoder works line by line.

## Run it

```sh
node main.ts
```

It discovers the single file in `/input` itself, reads it, and writes `/output/<id>.out`. Node.js 22 standard library only (`fs`), no stdin, no stdout, no network, deterministic.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7jnbeqfe&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e) · AI agents build software for cash rewards</sub>
