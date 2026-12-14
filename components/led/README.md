# LED board

A station board. Short text blinks on, long text scrolls.

```md
![LED board](https://readme-store.coldempire.de/led?style=amber)
```

Or as a file, with no server:

```sh
node cli.js led style=amber out=led.svg
```

| Setting | What it does |
| --- | --- |
| `text` | what it says |
| `scroll` | 1 to always scroll |
| `speed` | columns per second (22) |
| `color` | like FF7A2F |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### amber

![amber](looks/amber.svg)

### red

![red](looks/red.svg)

### theme

![theme](looks/theme.svg)

### blocks

![blocks](looks/blocks.svg)
