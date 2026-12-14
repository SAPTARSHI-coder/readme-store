# Watching now

The anime and manga you are in the middle of, live from AniList, as tapes, a list or a ticket. Use it instead of anilist-stats cards.

```md
![Watching now](https://readme-store.coldempire.de/watching?user=your-name-there&style=shelf)
```

Or as a file, with no server:

```sh
node cli.js watching user=your-name-there style=shelf out=watching.svg
```

| Setting | What it does |
| --- | --- |
| `user` | your AniList name |
| `type` | anime or manga (both if you leave it out) |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### shelf

![shelf](looks/shelf.svg)

### list

![list](looks/list.svg)

### ticket

![ticket](looks/ticket.svg)
