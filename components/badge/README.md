# Badge

A label and a value in twelve looks. It can show live numbers from GitHub and npm. Use it instead of shields.io.

```md
![Badge](https://readme-store.coldempire.de/badge?style=flat)
```

Or as a file, with no server:

```sh
node cli.js badge style=flat out=badge.svg
```

| Setting | What it does |
| --- | --- |
| `label` | left side |
| `value` | right side |
| `icon` | any tech, social or line icon name |
| `color` | like FF7A2F |
| `live` | stars, forks, issues, prs, license, release, language, followers, merged, commits, repos, total-stars, npm, downloads |
| `repo` | owner/name, for live |
| `user` | GitHub username, for live |
| `package` | npm package, for live |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### flat

![flat](looks/flat.svg)

### pill

![pill](looks/pill.svg)

### shine

![shine](looks/shine.svg)

### ticket

![ticket](looks/ticket.svg)

### terminal

![terminal](looks/terminal.svg)

### pixel

![pixel](looks/pixel.svg)

### sticker

![sticker](looks/sticker.svg)

### tag

![tag](looks/tag.svg)

### glass

![glass](looks/glass.svg)

### brutal

![brutal](looks/brutal.svg)

### keycap

![keycap](looks/keycap.svg)

### arcade

![arcade](looks/arcade.svg)
