# Bookshelf

What you are reading, with covers drawn for each title and how far you are.

```md
![Bookshelf](https://readme-store.coldempire.de/books?style=covers)
```

Or as a file, with no server:

```sh
node cli.js books style=covers out=books.svg
```

| Setting | What it does |
| --- | --- |
| `list` | title\|author\|how far, with ; between books |
| `title` | words on top |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### covers

![covers](looks/covers.svg)

### list

![list](looks/list.svg)
