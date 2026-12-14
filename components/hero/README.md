# Character maker

Make your own anime character. They blink, breathe and wait for you to push.

```md
![Character maker](https://readme-store.coldempire.de/hero?style=portrait)
```

Or as a file, with no server:

```sh
node cli.js hero style=portrait out=hero.svg
```

| Setting | What it does |
| --- | --- |
| `name` | under the portrait |
| `role` | under the name |
| `world` | a world for the background and the starting look |
| `cut` | spiky, messy, long, bob, twin, pony, swept, buns, hood, curls |
| `mood` | calm, smile, fierce, wink, happy, sleepy, shock, smirk |
| `outfit` | gi, uniform, hoodie, armor, cloak, kimono, sailor, jacket, suit |
| `extra` | headphones, glasses, mask, catears, bandana, eyepatch, halo, visor, scar, hat, horns, bow |
| `hair` | hair colour |
| `eyes` | eye colour |
| `skin` | skin colour |
| `wear` | outfit colour |
| `trim` | detail colour |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### portrait

![portrait](looks/portrait.svg)

### circle

![circle](looks/circle.svg)

### sticker

![sticker](looks/sticker.svg)

### bare

![bare](looks/bare.svg)
