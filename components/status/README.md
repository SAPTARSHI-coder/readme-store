# Status

What you are up to: a pulsing pill, a list, a phone notice, a swinging door sign.

```md
![Status](https://readme-store.coldempire.de/status?style=pulse)
```

Or as a file, with no server:

```sh
node cli.js status style=pulse out=status.svg
```

| Setting | What it does |
| --- | --- |
| `state` | open, busy, away, building, learning, hiring |
| `text` | your own words |
| `items` | for the list: Building: a game; Learning: Rust |
| `title` | title of the list |
| `from` | sender, for the phone notice |
| `icon` | line icon, for the phone notice |
| `color` | like FF7A2F |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### pulse

![pulse](looks/pulse.svg)

### now

![now](looks/now.svg)

### notify

![notify](looks/notify.svg)

### door

![door](looks/door.svg)

### onair

![onair](looks/onair.svg)
