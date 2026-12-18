# Developing Ithaca

[Project overview](../README.md) · [Design log](../design/design-log.md) · [Playtesting](../design/working-method.md)

## Local builds

Use Node.js 22.12 or newer and a browser with WebGL 2. Run `npm ci` once, then `npm run dev` for the local Vite server.

| Command | Result |
| --- | --- |
| `npm run build` | Type-check the source and build `dist/` for serving at a web root. |
| `npm run preview -- --port 3000` | Serve that production build locally for `npm test`. |
| `npm run standalone` | Build a self-contained `docs/index.html` with fonts and licence notices. This tracked file also works under the GitHub Pages repository path. |

## Tests

Run `npm run test:story` to check story transitions. The browser tests use Playwright with an installed Chromium executable. Set `CHROMIUM` if yours is outside `/usr/bin/chromium`.

Run `npm test` in a second terminal while the preview is running on port 3000. For the following checks, build the standalone page first. Set variables before the command, for example `LEGACY=1 npm run test:village`.

| Command | Coverage | Optional settings |
| --- | --- | --- |
| `OFFLINE=1 npm test` | Single-file game with the browser offline | |
| `npm run test:controls` | Encounter, lighting, orientation and pinch gestures | `GAME_URL` for a deployed build |
| `npm run test:farm` | Living farm, The Stranger, The Face of a King and Story desk routes, with save isolation | CI runs it as the `farm` suite |
| `npm run test:chapter` | Legacy v0.10 farm clock. It no longer matches the farm and is not run in CI | Retire when the farm is reworked |
| `npm run test:village` | Kitchen and main gate in landscape and portrait | `LEGACY=1` for a v0.5 rumour, following the flock and recognition |
| `npm run test:palace` | Hall and service passage, replay and reload in both orientations | `LEGACY=1` for a v0.6 village save |
| `npm run test:night` | Interview, reload, portrait replay and frame rate toggle | `LEGACY=1` for a v0.7 checkpoint |
| `npm run test:morning` | Both lanes, gate reload and portrait replay | `LEGACY=1` for a v0.8 ending or `POEM=1` for the Book 20 route |
| `npm run test:contest` | Mobile layouts, backing out, three endings, reload and the early road to town | |

For tests specific to an experiment, follow the build notes in [The Living Farm](../design/experiments/011-living-farm.md), [The Stranger](../design/experiments/012-the-stranger.md) or [The Face of a King](../design/experiments/013-the-face-of-a-king.md).

## Rendering and sound

The island is laid out by hand. The Three.js scene uses original meshes, seeded scenery details, procedural surf and Web Audio. On software WebGL, the renderer draws fixed scenery once at the exploration angle to reduce GPU load. Foliage stays still in that mode. Actors, wildlife, the camera and ocean remain animated. Cinzel and DM Sans are bundled through Fontsource under the SIL Open Font License. See [licences](../licenses/).

## GitHub Pages

GitHub Pages serves the root of `gh-pages`. A normal push to `main` updates the source and documentation without publishing the game.

**Preserve the live experiments.** The [deployment script](../deploy.mjs) replaces the entire Pages tree with the committed contents of `docs/`. An experiment present only on `gh-pages` would disappear. Before a release, compare the paths and preserve every published experiment, including `living-farm/`, `stranger/` and `face/`.

```sh
git fetch origin gh-pages
git diff --name-status FETCH_HEAD HEAD:docs
```

For a release using `npm run deploy`, build and test the standalone page, commit it with the source and any experiment pages to preserve, then check the diff above. Proceed only from a clean `main` with all intended paths accounted for. The command rebuilds and pushes the source and any changed Pages tree together.

Verify the main game in a fresh browser with `GAME_URL=https://petroslafaz.github.io/odysseygame/ npm test`. Check the [experiment links](../design/design-log.md) separately on a signed-out mobile browser.

## Publishing

GitHub Actions (`.github/workflows/ci.yml`) builds, runs the story and browser tests, then publishes. A push to `main` replaces only the root game page on `gh-pages`. A push to any other branch publishes a preview at `/h/<branch-name>/` (slashes become dashes) and prints the link in the run summary. Closing a pull request deletes that branch's preview. Other folders on `gh-pages`, such as `/awakening/`, are never touched. `npm run deploy` does the same root publish by hand from a clean `main`.
