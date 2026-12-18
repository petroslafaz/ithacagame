# The Awakening · v0.14

[Play the experiment](https://petroslafaz.github.io/ithacagame/awakening/?v=0.14) · [Compare the original beach](https://petroslafaz.github.io/ithacagame/ink/?v=0.13.3&arrival=shore)

From the repository root with Node 24 and Chromium installed, run

```sh
npm ci
node awakening/build.mjs
node awakening/test.mjs
PUBLIC=https://petroslafaz.github.io/ithacagame/awakening/ node awakening/test.mjs
```

The local run serves files from `awakening/dist` through Playwright. Set `CHROMIUM` for a browser outside `/usr/bin/chromium` and `SHOTS` to keep captures outside `dist/check`.

Each route gets a fresh 390 × 844 touch browser. One reopens the beach save and takes the stairs immediately. The other asks the shepherd, hides the gifts and accepts the disguise. The script checks which choices are available at the dogs and fails on browser errors. It uses reduced motion and accelerates dialogue with scripted clicks. Watch the wake-up with normal motion on a phone to judge pacing and performance.
