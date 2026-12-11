# Ithaca

[Play Ithaca](https://petroslafaz.github.io/ithacagame/) in a phone or desktop browser.

## Version 0.3 • A sail for Telemachus

Athena has news of Odysseus’s son. Meet her at Phorcys Bay, investigate the skiff and seek help at the farm. Eumaeus makes rounds between the house and pig pen. Keep an eye on the man in red.

- Tap the objective under the location to walk to it, or explore freely. The dog and the boat can provide different ways to earn trust.
- Decide whether to reveal your name to Eumaeus. Tap an answer or press 1 or 2. If he doubts you, return with evidence.
- Raise your signal from the skiff. Look for the ship in the channel and check your journal. This chapter has two outcomes.
- The chapter ends with the warning. The palace and persistent saves are outside this build.

## Version 0.2 • Argos

Tap the paw on the beach to whistle for Argos. Turn the sound on first to hear the whistle. Follow the steps up to Eumaeus together, or go alone to hear a different conversation. The pause menu lets you return to the beach and try both visits.

- Tap the sun or moon, or press T, to switch between daylight and dusk. This changes the lighting without advancing story time.
- Pinch, use the scroll wheel or press + and − to zoom. Conversations automatically frame the speakers and restore the exploration view afterwards.

## Play locally

Use Node.js 22.12 or newer. Run `npm ci`, then `npm run dev` and open the local Vite URL in a WebGL 2 browser. For the production build, run `npm run build` followed by `npm run preview`. Serve the generated dist folder at the root of a web server.

- Walk with WASD or the arrow keys. Click or tap a destination to walk there.
- Click Eumaeus to approach him. Press E or tap a nearby action to interact.
- Use J for the journal, M for ambient sound and Escape to close dialogue or pause.
- Return to the beach from the pause menu to reset. Refreshing also resets progress.

## Test

Run `npm run test:story` to check the story transitions, then `npm run standalone && npm run test:chapter` to play through both outcomes with simulated touch input. These scripts use Node 22.12+ with TypeScript stripping and the same Chromium executable as the tests below.

Start the preview on port 3000 and run `npm test` in another terminal. The Playwright test uses /usr/bin/chromium by default. Set CHROMIUM to another installed Chromium executable if needed.

Run `npm run test:argos` after `npm run standalone` for the encounter, lighting, portrait, landscape and pinch gesture checks. To test a deployed release, set `GAME_URL` to the release URL.

## Implementation

The island is laid out by hand. The Three.js scene uses original meshes, seeded scenery details, procedural surf and Web Audio. On software WebGL, fixed scenery is rendered once at the exploration angle to reduce GPU load. Foliage stays still in that mode. Actors, wildlife, the camera and ocean remain animated. Cinzel and DM Sans are bundled through Fontsource under the SIL Open Font License.

## Publish on GitHub Pages

Run `npm run standalone` to type-check the source and bundle the game, fonts and license notices into `docs/index.html`. The page is self-contained so it works under the repository subpath. Run `OFFLINE=1 npm test` to test the single-file build. Commit the updated page alongside the source.

Run `npm run deploy` on a clean main branch. It checks the build and pushes the source to main and changed game files to gh-pages together. GitHub Pages automatically publishes the root of gh-pages. Plain pushes to main only update the source.

Run `GAME_URL=https://petroslafaz.github.io/ithacagame/ npm test` to verify the live deployment in a fresh browser.
