# Ithaca

[Play Ithaca](https://petroslafaz.github.io/ithacagame/) in a phone or desktop browser.

## Version 0.4 • Father and son

Odysseus wakes at Phorcys Bay and meets a young shepherd. Follow the path to Eumaeus’s farm and decide how much to tell an old friend. The chapter ends as father and son prepare for the palace.

- Tap the objective under the location or the gold diamond to walk to an encounter. You can also explore on foot.
- Tap an answer or press 1 or 2. Revealing your identity to Eumaeus early changes what he asks of you and how he introduces you to Telemachus.
- Open the journal and select a completed episode under **Homer’s account** to compare the poem, the game’s interpretation and your choices.
- Tap the sun or moon, or press T, to change the light. Pinch, scroll or press + and − to zoom.
- Use **Return to the beach** in the pause menu to try a different path. Progress lasts for the current session.

### Following Homer

The chapter adapts Books 13–16 of [the Odyssey](https://www.gutenberg.org/ebooks/1727). Dialogue is original, the geography is compressed and events advance through interactions. The four dogs belong to Eumaeus. Argos’s encounter at the palace entrance in Book 17 falls outside this chapter.

For the route closest to the poem, crouch and drop the staff, then tell Eumaeus a Cretan tale. The other choices explore alternate events. Both routes lead to a private reunion with Telemachus. Athena warns him in Sparta and he avoids the ambush at sea.

## Play locally

Use Node.js 22.12 or newer. Run `npm ci`, then `npm run dev` and open the local Vite URL in a WebGL 2 browser. For the production build, run `npm run build` followed by `npm run preview`. Serve the generated dist folder at the root of a web server.

- Walk with WASD or the arrow keys. Click or tap a destination to walk there.
- Click the marked character to approach them. Press E or tap a nearby action to interact.
- Use J for the journal, M for ambient sound and Escape to pause or resume.
- Return to the beach from the pause menu to reset. Refreshing also resets progress.

## Test

Run `npm run test:story` to check the story transitions, then `npm run standalone && npm run test:chapter` to play through both outcomes with simulated touch input. These scripts use Node 22.12+ with TypeScript stripping and the same Chromium executable as the tests below.

Start the preview on port 3000 and run `npm test` in another terminal. The Playwright test uses /usr/bin/chromium by default. Set CHROMIUM to another installed Chromium executable if needed.

Run `npm run test:controls` after `npm run standalone` for the encounter, lighting, portrait, landscape and pinch gesture checks. To test a deployed release, set `GAME_URL` to the release URL.

## Implementation

The island is laid out by hand. The Three.js scene uses original meshes, seeded scenery details, procedural surf and Web Audio. On software WebGL, fixed scenery is rendered once at the exploration angle to reduce GPU load. Foliage stays still in that mode. Actors, wildlife, the camera and ocean remain animated. Cinzel and DM Sans are bundled through Fontsource under the SIL Open Font License.

## Publish on GitHub Pages

Run `npm run standalone` to type-check the source and bundle the game, fonts and license notices into `docs/index.html`. The page is self-contained so it works under the repository subpath. Run `OFFLINE=1 npm test` to test the single-file build. Commit the updated page alongside the source.

Run `npm run deploy` on a clean main branch. It checks the build and pushes the source to main and changed game files to gh-pages together. GitHub Pages automatically publishes the root of gh-pages. Plain pushes to main only update the source.

Run `GAME_URL=https://petroslafaz.github.io/ithacagame/ npm test` to verify the live deployment in a fresh browser.
