# HERA II stream pages

The pages the HERA II stream shows through OBS browser sources, served with GitHub Pages at
`https://heirloom-outpost.github.io/hera-ii-stream/`.

A change committed to `main` is published by GitHub Pages and shows on stream without touching the streaming computer.

| Page | Path | Source size |
|---|---|---|
| Announcements card | `announcements/announcements-card.html` | 900 x 1000 |
| Tournament: starting soon | `tournament/starting-soon.html` | 1920 x 1080 |
| Tournament: break | `tournament/break.html` | 1920 x 1080 |
| Tournament: between series | `tournament/between-series.html` | 1920 x 1080 |
| Tournament: scorebug | `tournament/scorebug.html` | 1920 x 1080 |
| Tournament: standings | `tournament/standings.html` | 1920 x 1080 |
| Tournament: champion | `tournament/champion.html` | 1920 x 1080 |
| Name crown | `name-crown/name-crown.html` | 1920 x 1080 |
| Tier list | `minigames/tier-list.html` | 1920 x 1080 |
| Loading bar | `overlays/loading-bar.html` | 1920 x 300 |
| Playbook rail | `playbook/playbook-rail.html` | 420 x 900 |
| Class reference: strobe ball | `class/strobe.html` | 1920 x 1080 |
| Class reference: beach ball loop | `class/beachball.html` | 1920 x 1080 |
| Class reference: horse in motion | `class/horse.html` | 1920 x 1080 |
| Hopper's Box card | `box/box-card.html?channel=NAME` | 900 x 1000 |
| Marathon live strip | `marathon/strip.html` | 1920 x 140 |
| Marathon rules card | `marathon/rules-card.html` | 1920 x 1080 |
| Song card ("now playing") | `song/` | 1920 x 1080 |
| Credits (a web page for viewers, not an OBS source) | `credits/` | any |

## What changes what

- **Announcements:** edit `announcements/announcements.js`. The card reads it every 10 seconds.
- **Hopper's Box card:** edit `box/box.js`: the wording, the chat command, how long the card stays and the gap between showings. The card reads it every 30 seconds. `box/box-card.html?hold=1` keeps the card up for checking.
- **Tournament:** edit `tournament/overlay.json`. The six pages read it every 15 seconds.
- **Marathon:** edit `marathon/marathon.js`: where the strip's fill stands (`strip.at`, a number in the strip's own units: beds down in December 2026; leave `at` out and the strip counts hours on air from `start` instead), the strip's marks, and the rules card's words and its place on the screen. Both pages read it every 15 seconds. `marathon/strip.html?test=20` shows the strip at 20 hours for checking; `marathon/rules-card.html?full=1` shows the card full screen.
- **Song card:** edit `song/song.js`: where the card sits (`x`, `y`, `scale`), its words, its colours, and whether it stays up or shows for a few seconds at each new song. Who is listening is not in this repository: it rides in the OBS source's own address (`?spotify=<Client ID of your own Spotify app>`, which reads Spotify itself after a one-time sign-in inside the source; or `?lb=<ListenBrainz user name>`).

## What does not belong here

This repository is public. Commissioned artwork, overlay addresses, tokens and the scene collection stay out of it.
