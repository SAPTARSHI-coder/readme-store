# The plan: every README component worth having

One link per component. Anyone puts `https://your-site/streak?user=THEIR-NAME` in their README and it works.
Your GitHub token stays on the server, so nobody ever sees it.

Tested on 13 Dec 2026 with GitHub's demo account. "Switched off" means the service answered
`402 Payment required: DEPLOYMENT_DISABLED`.

## 1. Live from GitHub

| Folder | What it is | What people use now | Problem found |
|:--|:--|:--|:--|
| `streak` | Days in a row | streak-stats | Works, one look only |
| `stats` | Stars, commits, PRs, issues, followers | github-readme-stats | Failed on a large account: "Could not fetch total commits" |
| `languages` | What you write in | github-readme-stats | Works, same service as above |
| `graph` | Contributions over time | github-readme-activity-graph | **Switched off** |
| `city` | Your year as a 3D city | github-profile-3d-contrib | Needs an Action set up in your repo |
| `calendar` | The contribution calendar, animated | ghchart, snk | Plain image, or needs an Action |
| `trophies` | Awards for real totals | github-profile-trophy | **Switched off** |
| `repo` | One pinned repository | github-readme-stats | Works |
| `contributors` | Everyone who helped | contrib.rocks | Works |
| `stars` | Star history of a repository | star-history | Works, carries their logo |
| `clock` | The hours you commit at | profile-summary-cards | Works |
| `activity` | What you did lately | github-activity-readme | Needs an Action set up in your repo |
| `wrapped` | Your year in one card | none that stays live | |
| `profile` | Photo, name, bio, totals | profile-summary-cards | Works |
| `views` | Visitor counter | komarev, visitorbadge, moe-counter | moe-counter answered my test with a bot check |

## 2. Words and headers

| Folder | What it is | What people use now |
|:--|:--|:--|
| `typing` | Text that types itself | readme-typing-svg |
| `banner` | Top and bottom banners | capsule-render |
| `heading` | Section titles | plain markdown |
| `divider` | Animated lines between sections | copied GIF lines |
| `quote` | A quote, yours or one of the day | github-readme-quotes |
| `joke` | A developer joke | readme-jokes |
| `marquee` | Scrolling ticker | none |
| `led` | LED board | none |
| `neon` | Neon sign | none |

## 3. Icons and badges

| Folder | What it is | What people use now |
|:--|:--|:--|
| `icons` | Tech tiles and 2,000+ line icons | skillicons |
| `badge` | Label and value | shields.io |
| `social` | Buttons for your links | shields.io |
| `status` | "Open to work" with a live dot | none |
| `skills` | Levels as bars, dots or a radar | hand-made tables |

## 4. Blocks

| Folder | What it is | What people use now |
|:--|:--|:--|
| `terminal` | A terminal that types commands | recorded GIFs |
| `code` | A code window with colours | carbon screenshots |
| `project` | A project card | hand-made tables |
| `timeline` | Jobs, studies, milestones | hand-made tables |
| `progress` | Goals and progress | hand-made bars |
| `countdown` | Days until a date | none |
| `music` | Now playing | Spotify cards that need a login |
| `weather` | Live weather in your city | none |
| `blog` | Latest posts from a feed | blog-post-workflow |

## 5. Scores from other sites

| Folder | Source |
|:--|:--|
| `leetcode` | Problems solved |
| `codeforces` | Rating and rank |
| `hackerrank` | Stars per badge |
| `npm` | Package downloads |
| `stackoverflow` | Reputation and badges |

## 6. The loop store

`loops`: animated scenes to use in place of GIFs. Each one comes as a sharp SVG and as a GIF.

## Anime and series worlds

What people use now: GIFs cut from real shows, which belong to the studios. Here: 24 original worlds (16 anime, 8 series). Each gives a poster, live stats, a chapter heading, a divider, a loop (SVG and GIF), a theme, and a whole README.

Pieces: poster, saga, tradingcard, hero, manga, dialogue, episode, chapter, trail.

## 8. The second idea list, 14 Dec 2026

| Idea | Where it is now |
|:--|:--|
| Themes by family: editors, modern, bold, retro, art | `theme`, 39 of them, in six groups in the gallery |
| Surfaces: glass, mesh, halftone, blueprint, scan lines | part of each theme, or `pattern=` |
| Speed, fonts, corners, glow, outline, shadow, size | `motion`, `type`, `radius`, `glow`, `stroke`, `shadow`, `scale` |
| Labels in other languages | `lang`, eight besides English |
| Light and dark versions | the Light and dark tab, and the Light version in the Studio |
| Time-of-day banner, bento card, isometric desk, old computer, footers | `daytime`, `bento`, `desk`, `retro`, `footer` |
| Skill groups, radar, file tree, system diagram, Mermaid | `toolkit`, `radar`, `tree`, `diagram` |
| Deploy, star, sponsor and docs buttons | `action` |
| Release log, reading list, WakaTime, PyPI, more blog sources | `releases`, `books`, `wakatime`, `pypi`, `blog` |
| Eight icon packs | `icons`: clay, wire, pixel, stamp, sketch, glass, keyboard and more |
| Mascot pack | `mascot`: Blip, 26 moods, also as loops |
| Abstract and 3D loops | `loops`: mercury, contours, ribbons, terrain, globe, tunnel, laptop and four desks |
| Drag and drop Studio, one theme for all, share and remix | `/studio` |
| README checker | in the Studio, and `node cli.js lint` |
| Roast my README, before and after | `/roast`, and the `verdict` card |
| Templates by job, project README | ten roles and `project` |

Left out, with the reason:

| Idea | Why |
|:--|:--|
| One-click deploy through a GitHub login | Needs a GitHub app registered by the owner. "Open on GitHub" does the same without any login |
| Live Spotify | Needs a Spotify app and each visitor's consent. Last.fm and typed songs work |
| Credly and Holopin badges | No open data source that can be relied on |
| JetBrains Mono, Space Grotesk and other fonts | Not on this computer. They are free, but have to be downloaded first |
| Rendered 3D pictures | Drawn as SVG instead: lighter, sharper, and they follow the theme |
| Windows 95, Game Boy, Cyberpunk by name | Other people's brands. The looks are here under their own names |

## 9. The redesign, night of 14 Dec 2026

The store worked but did not feel premium. The main reason was the art: big close-ups with thick, even outlines. What changed:

| Part | Before | Now |
|:--|:--|:--|
| Worlds | One close-up each | A cinematic scene each, drawn to fit a screen, a banner and a tall poster (`worlds/views.js`) |
| Characters | Flat shapes, black outlines | Hair built from single locks, layered eyes, fine coloured lines (`kit/hero.js`) |
| Home page | One long page with everything | A full-screen scene, your README in it, then posters. The site wears the colours of the world |
| Everything else | On the home page | Its own page, `/browse`, with themes you can try on all pieces at once |
| Search | A filter | Every page except the Studio, with ⌘K |
| Studio, roast | Plain tools | A proper creative tool, and a comedy stage |
| New pieces | | `view` and `cover` |
| Going online | Everything through one function | Pictures, scripts and GIFs served as files (`tools/public.mjs`), pages with a security policy |

## 10. After the big README catalogue, 14 Dec 2026

A long report on every README tool was checked line by line against GitHub and the live sites. What came out of it:

| Idea | Where it is now |
|:--|:--|
| Year in review | `/season` and the `season` piece: seven scenes, 14 heroes, saved as a picture or an MP4 |
| Virtual pets | `pet`: Blip hatches, grows and fills its room |
| Playable READMEs | `node cli.js play setup`: visitors feed Blip through an issue |
| Contribution games | `calendar` style `bricks`, next to snake, muncher and invaders |
| AniList, Discord, chess | `watching`, `discord`, `chess` |
| Services that died from their own success | 3 requests for a season instead of 10, a shared store (`kit/shelf.js`), old answers instead of errors |
| List of dead services | Tried by hand. Three that our checker called dead were alive, and five were missing |

Left out: guestbooks with free text (strangers could write on your profile), Steam, Duolingo and Goodreads (no open source that can be relied on, or a key is needed), painting the graph with backdated commits (faking work is not a feature).
