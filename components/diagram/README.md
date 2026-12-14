# System diagram

How your project fits together, with data moving along the lines. Also copies as Mermaid. Use it instead of draw.io screenshots.

```md
![System diagram](https://readme-store.coldempire.de/diagram?style=services)
```

Or as a file, with no server:

```sh
node cli.js diagram style=services out=diagram.svg
```

| Setting | What it does |
| --- | --- |
| `flow` | your own: User > API > Database; API > Cache |
| `title` | on top |

Every card also takes the [shared settings](../../README.md#settings-every-piece-understands).

## Looks

### services

![services](looks/services.svg)

### rag

![rag](looks/rag.svg)

### cicd

![cicd](looks/cicd.svg)

### events

![events](looks/events.svg)

### agent

![agent](looks/agent.svg)
