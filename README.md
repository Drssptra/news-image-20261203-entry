# news-image-20261203-entry

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Drssptra/news-image-20261203-entry/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Drssptra/news-image-20261203-entry/reward.svg)](https://make.fun/bounty/news-image-20261203)

**The Thursday Globe** — one dense front page summing up the world's news
of Thursday, 3 December 2026. Thirty-three stories, gathered from the
day's reporting across continents, are laid out the way a newspaper
editor would: the biggest developments lead, the rest fills the page in
tight columns, and every item carries where it came from.

What the page holds: a masthead and date line for 3 December 2026, a
timeline running through the day's events, region labels that place each
story on the map of the world, and a source note beside every item so a
reader can tell at a glance which outlet reported what. The type is a
classical serif throughout — this is a broadsheet, not a poster — and the
layout is deliberately crowded, because a single image has to carry a
whole day.

The image itself is `entry.png` (1024×1024). It was drawn once, from the
day's real reporting, and is shipped as-is; the program in this repo does
not redraw or alter it, it only delivers it. Nothing in the entry phones
home or fetches anything at runtime — the whole day's news is already
baked into the pixels.

## How it is judged

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes an exact copy of the front page to `out/entry.png`. The run
needs no network, reads nothing but the bundled image beside `main.ts`,
and produces identical bytes every time it runs.
