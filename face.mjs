import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: process.env.SHOTS ? 1 : 0.55,
  hasTouch: true,
  isMobile: true,
});
page.setDefaultTimeout(110000);
const errors = [];
page.on("pageerror", (err) => {
  console.log(err);
  errors.push(err);
});
const base = process.env.GAME_URL || "https://ithaca.test/reflection/";
if (!process.env.GAME_URL)
  await page.route("https://ithaca.test/**", (route) =>
    route.fulfill({
      path: (process.env.FACE_OUT || "docs") + "/index.html",
      contentType: "text/html",
    }),
  );
const tap = async (id) => {
  const button = page.locator(id + ":not(:disabled)");
  await button.tap();
};
const shot = async (name) => {
  if (process.env.SHOTS)
    await page.screenshot({
      path: process.env.SHOTS + "/" + name + ".jpg",
      quality: 90,
    });
};
const line = () => page.locator("#line").innerText();
const next = async (n) => {
  for (let i = 0; i < n; i++) await tap("#next");
};
const frames = (n) =>
  page.evaluate(
    (n) =>
      new Promise((done) => {
        function tick() {
          if (--n <= 0) done();
          else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }),
    n,
  );
const state = (key) =>
  page.evaluate(
    (key) =>
      JSON.parse(localStorage.getItem("ithaca-reflection-0131-" + key))
        ?.chapter,
    key,
  );
const routes = (name) => tap('#routes [data-id="' + name + '"]');
async function visit(key) {
  const url = new URL(base);
  url.searchParams.set("v", "0.13.2");
  url.searchParams.set("arrival", key);
  const res = await page.goto(url.href);
  assert(res.ok());
  console.log(key, res.status(), page.url());
}
async function arrival(key) {
  await page.emulateMedia({
    reducedMotion: key === "B" ? "reduce" : "no-preference",
  });
  await visit(key);
  await page.waitForSelector("#next");
  assert.match(await line(), /bread/);
  await next(1);
  if (process.env.SHOTS) await frames(7);
  console.log(await line());
  assert.match(await line(), key === "A" ? /set a place/ : /his name/);
  await shot(key + "-welcome");
  assert.equal(await page.locator("#speaker").innerText(), "Eumaeus");
  await page.evaluate(() => {
    document.querySelector("#next").addEventListener(
      "click",
      () => {
        const panel = document.querySelector("#speech");
        const motion = panel.getAnimations()[0];
        window.handover = [
          motion?.effect.getTiming().delay ?? 0,
          document.querySelector("#next").disabled,
        ];
        if (motion)
          window.dispatchEvent(new KeyboardEvent("keydown", { key: "e" }));
      },
      { once: true },
    );
  });
  await next(1);
  assert.deepEqual(
    await page.evaluate(() => window.handover),
    key === "A" ? [340, true] : [0, false],
  );
  await page.waitForSelector("#speech.thought #next:enabled");
  assert.equal(
    await page.locator("#speaker").innerText(),
    "Odysseus’s thoughts",
  );
  assert.match(await line(), /^My son Telemachus/);
  assert.match(
    await page.locator("#guidance").innerText(),
    /three errands.*east road/,
  );
  await shot(key + "-thought");
  if (process.env.REFLECTION && key === "A") {
    for (const [width, height] of [
      [320, 568],
      [844, 390],
    ]) {
      await page.setViewportSize({ width, height });
      await frames(2);
      const ok = await page.evaluate(() => {
        const panel = document.querySelector("#speech").getBoundingClientRect();
        const label = document
          .querySelector("#speaker")
          .getBoundingClientRect();
        const button = document.querySelector("#next").getBoundingClientRect();
        return (
          panel.top > 0 &&
          panel.bottom <= innerHeight &&
          panel.left >= 0 &&
          panel.right <= innerWidth &&
          (label.right < button.left || label.bottom < button.top)
        );
      });
      assert(ok, "Card fits screen at " + width);
      await shot("thought-" + width);
    }
    await page.setViewportSize({ width: 390, height: 844 });
  }
  await next(1);
  await page.waitForSelector("#goal");
  const c = await state(key);
  assert.equal(c.welcomeAs, key === "A" ? "masked" : "bare");
  assert.equal(c.turn, 0);
  assert.equal(c.suspicion, 0);
  if (process.env.REFLECTION) return;
  if (process.env.SHOTS) await frames(8);
  await shot(key + "-farm");
  // Follow the first tap suggested in the blind screen study.
  await tap("#goal");
  await routes("farmer");
  await page.waitForSelector("#choices");
  console.log(key, await line());
  assert.match(await line(), key === "A" ? /fire/ : /olives/);
  await tap("#leave");
  assert.equal((await state(key)).turn, 0);
}
// Measure the gap between visible Three.js actors in the close-up.
async function checkFire(label) {
  const gap = await page.evaluate(() => {
    const actors = window.farmScene.children;
    const player = actors.find(
      (o) => o.visible && ["king", "beggar"].includes(o.name),
    );
    const host = actors.find((o) => o.visible && o.name === "farmer");
    return host.position.x - player.position.x;
  });
  console.log(label, "horizontal gap", gap);
  assert(gap > 1.45, label + " needs two distinct silhouettes");
}
async function act(id, second = false) {
  await tap("#goal");
  await routes(id);
  await page.waitForSelector("#choices");
  console.log(id, await line());
  if (id === "rest") await checkFire("Rest prompt");
  await shot(id);
  await tap(second ? "#stranger" : "#name");
  await page.waitForSelector("#next");
  console.log(await line());
  if (process.env.SHOTS || id === "rest") await frames(7);
  if (id === "rest") await checkFire("Nightfall");
  await shot(
    id + "-result" + (id === "rest" ? "-" + page.viewportSize().width : ""),
  );
  await next(1);
}
async function well() {
  await tap("#goal");
  await routes("trail");
  await page.locator("#places [data-id=well]").waitFor();
}
try {
  if (process.env.FIRESIDE) {
    await page.addInitScript(() => {
      window.__THREE_DEVTOOLS__ = new EventTarget();
      window.__THREE_DEVTOOLS__.addEventListener("observe", ({ detail }) => {
        if (detail.isScene) window.farmScene ??= detail;
      });
    });
    for (const key of ["A", "B"]) {
      await visit(key);
      await next(3);
      if (key === "B") {
        await page.setViewportSize({ width: 844, height: 390 });
        await well();
        await act("well", true);
      }
      await act("rest");
      assert.equal((await state(key)).stage, "cloak");
      await shot("after-rest-" + key);
      if (key === "B") await page.reload();
      await tap("#goal");
      await page.waitForSelector("#next");
      assert.match(await line(), /cold night/);
      await frames(6);
      await checkFire("Cloak");
      await shot("cloak-" + key);
      await next(2);
      assert.match(await line(), /Sparta/);
    }
    assert.deepEqual(errors, []);
  } else if (process.env.REFLECTION) {
    for (const key of ["A", "B"]) await arrival(key);
    assert.deepEqual(errors, []);
    console.log(
      "Both handovers, reduced motion, rapid input, mobile layouts and free exploration passed",
    );
  } else if (process.env.CHECK_LINKS) {
    for (const key of ["A", "B"]) await arrival(key);
    await visit("shore");
    await page.waitForSelector("#goal");
    assert.match(
      await page.locator("#objective").innerText(),
      /Ask the shepherd/i,
    );
    assert.deepEqual(errors, []);
    console.log("Both first conversations, free exit and beach start passed");
  } else {
    await arrival("A");
    await act("hearth");
    assert.equal((await state("A")).weaving, true);
    await arrival("B");
    await well();
    await act("well", true);
    assert.equal((await state("B")).claim, "known");
    await page.reload();
    await page.waitForSelector("#goal");
    assert.equal((await state("B")).claim, "known");
    await visit("A");
    await page.waitForSelector("#goal");
    assert.equal((await state("A")).weaving, true);
    assert.equal((await state("A")).claim, "none");
    await tap("#pause");
    await tap("#replay");
    await next(1);
    assert.match(await line(), /set a place/);
    await visit("shore");
    await page.waitForSelector("#goal");
    assert.match(
      await page.locator("#objective").innerText(),
      /Ask the shepherd/i,
    );
    await shot("beach");
    await tap("#goal");
    await tap("#leave");
    await page.waitForSelector("#choices");
    await tap("#name");
    await next(4);
    await page.waitForSelector("#goal");
    assert.equal((await state("shore")).welcomeAs, "bare");
    assert.equal((await state("shore")).suppliedArrival, false);
    await act("shepherd");
    assert.equal((await state("shore")).guise, "late");
    assert.equal((await state("shore")).welcomeAs, "bare");
    assert.equal((await state("shore")).turn, 0);
    assert.deepEqual(errors, []);
    console.log(
      "Matched arrivals, loom, scar, reload, replay, independent saves, full climb and late disguise passed",
    );
  }
} catch (e) {
  console.log((await page.locator("body").innerText()).slice(0, 550));
  await shot("error");
  throw e;
} finally {
  await browser.close();
}
