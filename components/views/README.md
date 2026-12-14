# Visitor counter

Counts visits, on an odometer, nixie tubes, a pocket calculator or a plain pill. Use it instead of komarev, visitorbadge, moe-counter.

```md
![Visitor counter](https://readme-store.coldempire.de/views?key=your-name&style=odometer)
```

Or as a file, with no server:

```sh
node cli.js views key=your-name style=odometer out=views.svg
```

| Setting | What it does |
| --- | --- |
| `key` | any name for your counter, like your GitHub username |
| `base` | start from this number |
| `digits` | how many digits to show |
| `label` | the word on the pill |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### odometer

![odometer](looks/odometer.svg)

### nixie

![nixie](looks/nixie.svg)

### lcd

![lcd](looks/lcd.svg)

### pixel

![pixel](looks/pixel.svg)

### pill

![pill](looks/pill.svg)
