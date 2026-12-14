# Dialogue box

Introduce yourself like a visual novel, a pixel game, or a boss fight with a bug.

```md
![Dialogue box](https://readme-store.coldempire.de/dialogue?style=novel)
```

Or as a file, with no server:

```sh
node cli.js dialogue style=novel out=dialogue.svg
```

| Setting | What it does |
| --- | --- |
| `name` | who is talking |
| `text` | what they say |
| `world` | powerup, shadow, ronin, tide, mecha, starlight, lantern, voyage, kaiju, neoncity, dungeon, rooftop, exorcist, noodle, encore, final, redstorm, heist, lab, keep, starcrawl, caseboard, nightschool, deadroad |
| `options` | choices with ; between them, for rpg |
| `enemy` | who you fight, for battle |
| `level` | your level, for battle |
| `cut` | change the character: see Character maker |
| `hair` | hair colour |
| `mood` | smile, fierce, wink… |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### novel

![novel](looks/novel.svg)

### rpg

![rpg](looks/rpg.svg)

### battle

![battle](looks/battle.svg)
