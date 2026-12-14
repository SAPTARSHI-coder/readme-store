# Time of day

A header whose sky, sun, moon and greeting follow your own clock.

```md
![Time of day](https://readme-store.coldempire.de/daytime?style=sky)
```

Or as a file, with no server:

```sh
node cli.js daytime style=sky out=daytime.svg
```

| Setting | What it does |
| --- | --- |
| `text` | your name, or your city for the pill |
| `sub` | small line |
| `tz` | your time zone, like 5.5 for India |
| `hour` | to preview an hour, 0 to 23 |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### sky

![sky](looks/sky.svg)

### pill

![pill](looks/pill.svg)
