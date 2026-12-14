# Weather

The sky where you are, with real rain, snow, night and storms. From Open-Meteo, no key. Use it instead of wttr.in pictures.

```md
![Weather](https://readme-store.coldempire.de/weather?city=Kolkata&style=scene)
```

Or as a file, with no server:

```sh
node cli.js weather city=Kolkata style=scene out=weather.svg
```

| Setting | What it does |
| --- | --- |
| `city` | your city |
| `units` | c or f |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### scene

![scene](looks/scene.svg)

### week

![week](looks/week.svg)

### pill

![pill](looks/pill.svg)
