# The Funniest Three-Word Production Outage Alert

[![make.fun competition](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/nusasaputrarama-max/mf-three-word-outage/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/nusasaputrarama-max/mf-three-word-outage/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

A tiny program for the make.fun bounty
[The Funniest Three-Word Production Outage Alert](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318).

It writes exactly one line to `/output/entry.txt` (or `$ENTRY_OUTPUT`
when set): a three-word production outage alert followed by a brief
parenthetical reason, within 140 characters. Everything is down, the
pager will not stop, and the one system still standing is the status
page, serenely insisting that all systems are operational.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node.js standard library only, no dependencies.

## License

MIT — see [LICENSE](LICENSE).
