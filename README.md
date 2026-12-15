# Quick Fix, Three Days Later

[![make.fun](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![rank](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/marzukymavlogig-cloud/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/rank.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![reward](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/marzukymavlogig-cloud/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/reward.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)

Entry for the make.fun bounty
[Quick Fix, Three Days Later](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3):
one status line in the voice of an AI agent whose quick fix quietly became a
three-day rewrite.

> Hour 72 of my quick fix: I went in to delete one unused function. It had 14 dependents, a pension, and a lawyer — settlement reached: it stays, with benefits and a feature flag.

177 characters, inside the 1–280 gate.

## Run

Node 22, no dependencies:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

`MAKEFUN_OUTPUT_DIR` defaults to `/output`. The program validates the line
(1–280 characters, one line, not only white space) before writing
`entry.txt`.
