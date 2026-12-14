# Profile card

Your photo, name, bio and totals, as a card, a conference badge or a cover. Use it instead of profile-summary-cards.

```md
![Profile card](https://readme-store.coldempire.de/profile?user=your-github-name&style=card)
```

Or as a file, with no server:

```sh
node cli.js profile user=your-github-name style=card out=profile.svg
```

| Setting | What it does |
| --- | --- |
| `name` | instead of the name on GitHub |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### card

![card](looks/card.svg)

### id

![id](looks/id.svg)

### cover

![cover](looks/cover.svg)
