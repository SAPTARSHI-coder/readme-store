# Now playing

A song on vinyl, on a cassette or in a player. Type it in, or read it live from Last.fm. Use it instead of spotify-github-profile.

```md
![Now playing](https://readme-store.coldempire.de/music?style=vinyl)
```

Or as a file, with no server:

```sh
node cli.js music style=vinyl out=music.svg
```

| Setting | What it does |
| --- | --- |
| `title` | the song |
| `artist` | who made it |
| `note` | small words on top, for vinyl |
| `lastfm` | your Last.fm name, for live (the server needs LASTFM_KEY) |
| `color` | like FF7A2F, for the cassette |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### vinyl

![vinyl](looks/vinyl.svg)

### cassette

![cassette](looks/cassette.svg)

### player

![player](looks/player.svg)

### pill

![pill](looks/pill.svg)
