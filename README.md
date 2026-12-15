<p align="center"><img src="gallery/readme/banner.svg" width="100%" alt="README Store. Your GitHub deserves an opening scene."></p>

# README Store

24 anime and series worlds for your GitHub README. Pick one and the whole page follows: poster, stats, cards, loops. All of it moves, all of it matches.

**[Play your year](https://readme-store.coldempire.de/season)** or **[step into the store](https://readme-store.coldempire.de)**. No login, no install. New to this? Here is [how to make a GitHub profile README](https://readme-store.coldempire.de/guide), and here are [all 24 worlds](https://readme-store.coldempire.de/worlds).

<p align="center"><img src="gallery/readme/worlds.webp" width="100%" alt="The posters of all 24 worlds, from Power Up to Dead Road"></p>

## Your year, as an anime season

<p align="center"><img src="gallery/readme/season.webp" width="100%" alt="Six season posters: a fox shrine, a ronin, neon rain, a magical girl, a tide and a dungeon"></p>

Open [`/season`](https://readme-store.coldempire.de/season), type a GitHub username, and watch the year in seven scenes: how much, how long, the biggest day, the favourite weekday, the main language, and the kind of hero it all makes you. There are 14 kinds, from *The Unbroken* to *The Origin Story*, and each one says why, with the number behind it.

Save it as a picture for a story, a post or a banner, or as an MP4. Both are made in the browser, so nothing is uploaded. Or put it in your README:

```md
![My year](https://readme-store.coldempire.de/season.svg?user=your-name)
```

## Blip lives here

<p align="center"><img src="components/pet/looks/room.svg" width="100%" alt="Blip the ghost in its room, with books, a jar of stars, a cup and a plant"></p>

A pet that eats commits. It starts as an egg and ends as a legend with a crown. The room is yours: a book for every language, your stars in the jar, a cup for merged pull requests, and a plant that grows with the streak. Stay away for a week and it falls asleep. It never dies.

**Visitors can feed it, right on your profile.** They click a snack, GitHub opens an issue that is already filled in, they press the green button, and Blip eats. Their name shows up under the picture.

```sh
node cli.js play setup user=your-name
```

That writes the picture, the links and the workflow. Nothing a visitor types is ever used: only their username, and a snack from a fixed menu, once a day.

## Start

```sh
git clone https://github.com/SAPTARSHI-coder/readme-store
cd readme-store
npm run dev
```

Open http://localhost:4321. There is nothing to install beyond Node 20. For live GitHub numbers, start it with a token: `GITHUB_TOKEN=$(gh auth token) npm run dev`.

In a hurry? One command writes a whole README with its pictures:

```sh
node cli.js readme ronin user=your-name name="Your Name" out=my-readme
```

## What is inside

<p align="center"><img src="components/saga/looks/neoncity.svg" width="49%" alt="Stats in the Neon Rain world"> <img src="components/saga/looks/starlight.svg" width="49%" alt="Stats in the Starlight Oath world"></p>
<p align="center"><img src="components/tradingcard/looks/holo.svg" width="24%" alt="Holo card"> <img src="components/tradingcard/looks/gold.svg" width="24%" alt="Gold card"> <img src="components/tradingcard/looks/wanted.svg" width="24%" alt="Wanted poster"> <img src="components/cover/looks/lantern.svg" width="24%" alt="Film poster of the Lantern Path world"></p>
<p align="center"><img src="components/manga/looks/strip.svg" width="100%" alt="A manga strip with your own words"></p>

- **76 pieces in 565 looks**: streaks, stats, graphs, a 3D year, posters, banners, bento cards, badges, terminals, file trees, moving diagrams, timelines, releases and more. Each has its own folder in [`components`](components), with every look.
- **Live cards from where you hang out**: what you are watching on AniList, your Discord status, Chess.com and Lichess, LeetCode, Codeforces, WakaTime, Stack Overflow, npm and PyPI.
- **Four arcade games played on your own commits**: a snake, a muncher, invaders, and a brick game where the ball really bounces.
- **A character maker**: hair, eyes, mood, outfit and extras. They blink and breathe, and turn up on your cards and in your manga.
- **Blip**, a small ghost with 26 moods, from "ship it" to "rainy deploy".
- **86 loops** as SVG and GIF, in [`loops`](loops).
- **135 tech logos and 2,158 line icons** you can line up in one picture, in 16 finishes from clay to pixel.
- **63 themes**: 39 to work with, and every world's colours on every other piece.

<p align="center"><img src="components/mascot/looks/ship.svg" width="18%" alt="Blip, shipping it"> <img src="components/mascot/looks/bugs.svg" width="18%" alt="Blip, hunting a bug"> <img src="components/mascot/looks/coffee.svg" width="18%" alt="Blip with coffee"> <img src="components/mascot/looks/review.svg" width="18%" alt="Blip, reviewing"> <img src="components/mascot/looks/onfire.svg" width="18%" alt="Blip, on fire"></p>

Every character and place is original. Please keep it that way if you add one: no characters, logos or frames from real shows.

## The pages

| Page | What it does |
| --- | --- |
| `/` | Step into a world, type your name, see your whole README in it. Make a character. |
| `/browse` | Every piece, loop and icon. Try any theme on all of them at once, then copy one line. |
| `/studio` | Drag pieces onto a page, see it in dark, dimmed, light and on a phone. Take it away as files, text, a picture or a link other people can remix. |
| `/season` | Type a GitHub username and watch the year as the opening of a show. Save it as a picture or a video. |
| `/roast` | Type a GitHub username. Blip reads the README, jokes about it, says how to fix it, and shows a new one next to it. |

<p align="center"><img src="gallery/art/studio.webp" width="49%" alt="The Studio, with pieces on the left and a README in the middle"> <img src="gallery/readme/roast.webp" width="49%" alt="Blip the ghost on a small stage, about to roast a README"></p>

There are ten starting points by what you do (`ai`, `indie`, `design`, `student`, `rust`, `maintainer`, `data`, `game`, `devops`, `security`), one for a project, and one per world. The command line knows them too:

```sh
node cli.js readme ai user=your-name out=my-readme
node cli.js readme project repo1=owner/name out=my-readme
```

## Three ways to use it

**As files.** The commands above, or one piece at a time:

```sh
node cli.js streak user=your-name style=wide out=assets/streak.svg
```

**As links.** Nothing to set up:

```md
![Streak](https://readme-store.coldempire.de/streak?user=your-name&style=wide)
```

Want your own? Put this folder on Vercel with a `GITHUB_TOKEN`, a classic token with no scopes ticked. It stays on the server, and people who use your links never see it. More visitors than one token can handle? `GITHUB_TOKENS` takes several, separated by commas, and with `KV_REST_API_URL` and `KV_REST_API_TOKEN` (Upstash for Redis, in the Storage tab of Vercel) all servers share what they have already asked. `ONLY_USERS=name1,name2` keeps a server to yourself.

**On a schedule**, with the [GitHub Action](https://github.com/marketplace/actions/readme-store). Save this as `.github/workflows/cards.yml`, then press **Run workflow** once in the Actions tab:

```yaml
name: Cards
on:
  schedule: [{ cron: '23 */6 * * *' }]
  workflow_dispatch:
permissions: { contents: write }
jobs:
  cards:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: SAPTARSHI-coder/readme-store@v1
        with:
          world: neoncity
          cards: season, pet, saga
```

It draws `assets/season.svg`, `assets/pet.svg` and `assets/saga.svg`, saves them, and shows you the lines to paste into your README. Add a look after a colon, like `pet:camp` or `calendar:bricks`. If GitHub is down that day, the old pictures stay.

Want every setting? Put a `readme-store.json` in the repository, and it takes over:

```json
{
  "defaults": { "theme": "neoncity" },
  "cards": [
    { "card": "saga", "style": "neoncity", "out": "assets/saga.svg" },
    { "card": "graph", "style": "area", "out": "assets/graph.svg" }
  ]
}
```

> [!WARNING]
> **GitHub switches off scheduled workflows after 60 days without activity in a public repository.** Your pictures then stop changing, and nothing looks broken. The commits this workflow makes count as activity, so it normally keeps itself awake. If yours has gone quiet, open the **Actions** tab, pick the workflow and press **Enable workflow**.

## Check a README

```sh
node cli.js lint README.md
```

It says what GitHub would remove or break: scripts and styles, unclosed tags, pictures without alt text, placeholders, and pictures that are too heavy. It also knows which picture services have closed, are about to, or have moved. That list was checked by hand on 14 December 2026.

## Settings every piece understands

| Setting | Values |
| --- | --- |
| `theme` | any of the 63 names |
| `accent` `accent2` `accent3` `bg` `fg` | your own colours, like `FF7A2F` |
| `motion` | `subtle`, `hyper`, `static` |
| `type` | `geist`, `mono`, `serif`, `pixel` |
| `lang` | `es`, `fr`, `de`, `pt`, `hi`, `bn`, `ja`, `zh` for the labels on live cards |
| `pattern` | `none`, `dots`, `grid`, `lines`, `tone`, `spot`, `mesh`, `glass`, `scan` |
| `radius` `stroke` `glow` `scale` | corners, outline, glow from 0 to 100, size |
| `shadow=hard` `border=0` `clear=1` | a hard shadow, no outline, no background |
| `crop` | keep only the left part, in pixels: a narrower title for phones |

### A new world on every reload

Put `shuffle` where a world or theme goes (`style=shuffle`, `theme=shuffle` or `world=shuffle`) and give every picture of your README the same `deck`, like your username. Each visit shows the next of the 24 worlds, and all the pictures of one visit agree. In words, `{world}`, `{n}` and `{count}` become the world's name, its number and 24.

```md
![](https://readme-store.coldempire.de/chapter.svg?style=shuffle&deck=your-name&n=1&text=World+{n}+of+{count}:+{world})
```

## Make your own

[`CONTRIBUTING.md`](CONTRIBUTING.md) shows how to add a world, a piece or a loop. Each is one small file, and it then turns up on every page by itself.

## Good to know

- GitHub now shares star dates only with a repository's owner, so `stars` needs the owner's token.
- Visitor counts need a free key-value store online (`KV_REST_API_URL`, `KV_REST_API_TOKEN`). On your own machine they use a small file.
- The code and pictures are MIT ([`LICENSE`](LICENSE), and [`NOTICE`](NOTICE) for what others made). Letters come from Geist and Alegreya (SIL Open Font License 1.1, `kit/FONTS.LICENSE`). Line icons are Lucide (ISC, `kit/lucide.LICENSE`). Some tech marks follow Simple Icons (CC0). Logos belong to their owners.
