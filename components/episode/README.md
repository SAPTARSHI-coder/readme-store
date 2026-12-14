# Episode

Your project as a show: a player with subtitles, end credits, or the next episode.

```md
![Episode](https://readme-store.coldempire.de/episode?style=player)
```

Or as a file, with no server:

```sh
node cli.js episode style=player out=episode.svg
```

| Setting | What it does |
| --- | --- |
| `title` | name of the show |
| `ep` | like S1 E4 |
| `text` | the subtitle |
| `world` | powerup, shadow, ronin, tide, mecha, starlight, lantern, voyage, kaiju, neoncity, dungeon, rooftop, exorcist, noodle, encore, final, redstorm, heist, lab, keep, starcrawl, caseboard, nightschool, deadroad |
| `value` | how far along, 2 to 98 |
| `left` | time left |
| `cast` | for credits: Role: Name; Role: Name |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### player

![player](looks/player.svg)

### credits

![credits](looks/credits.svg)

### next

![next](looks/next.svg)
