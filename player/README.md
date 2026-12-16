# Ithaca · Standalone story

[Play on a phone](https://petroslafaz.github.io/ithacagame/story/?v=0.13.4) · [Download Ink](https://petroslafaz.github.io/ithacagame/story/Ithaca.ink) · [Download compiled JSON](https://petroslafaz.github.io/ithacagame/story/Ithaca.json)

Open [Ithaca.ink](../narrative/Ithaca.ink) alone in an Ink editor or import the JSON into an Ink runtime. Both play from Phorcys Bay to the end of the contest. Choose **Start at a chapter** to supply an earlier history. **Compare earlier farm dialogue** leads to a separate script archive. In the web reader, **Undo** retraces one choice. Reloading restores the last path in this browser.

This is a review copy of the scripted v0.13.3 game at `503c37d`. Travel, watching and approaching people become choices. The file includes the story logic it needs, with no calls into the game. Browser drafts and 3D saves stay separate. Editing the Ink changes this edition only. Carry accepted changes across to the game and check both versions.

## Rebuild and test

Run from the repository root after `npm ci` with Node 24.

```sh
node player/test.mjs
node player/build.mjs
node player/mobile.mjs
```

The build writes a self-contained reader and both downloads to `dist/story/`. Keep those three files together. The browser test uses Chromium at `/usr/bin/chromium` or the path in `CHROMIUM`. Set `GAME_URL` to the published directory with a trailing slash to check a deployment against the local files.

The reader stores choice indexes. Change its storage key when changing branch order so that old choices cannot silently lead to a different scene.
