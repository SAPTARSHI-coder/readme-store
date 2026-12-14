# Blog posts

Your latest posts as a list, a newspaper front page or books on a shelf. Use it instead of blog-post-workflow.

```md
![Blog posts](https://readme-store.coldempire.de/blog?devto=your-dev-name&style=list)
```

Or as a file, with no server:

```sh
node cli.js blog devto=your-dev-name style=list out=blog.svg
```

| Setting | What it does |
| --- | --- |
| `devto` | your DEV name |
| `medium` | your Medium name |
| `hashnode` | your Hashnode name |
| `substack` | your Substack name |
| `youtube` | your channel number, it starts with UC |
| `feed` | your RSS address (its host must be in FEED_HOSTS) |
| `posts` | or type them: title\|2026-04-01; title\|date |
| `count` | how many, for the list |
| `name` | name of the newspaper |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### list

![list](looks/list.svg)

### paper

![paper](looks/paper.svg)

### shelf

![shelf](looks/shelf.svg)
