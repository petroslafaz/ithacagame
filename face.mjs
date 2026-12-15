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
const base = process.env.GAME_URL || "https://ithaca.test/face/";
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
      JSON.parse(localStorage.getItem("ithaca-face-013-" + key))?.chapter,
    key,
  );
const routes = (name) => tap('#routes [data-id="' + name + '"]');
async function visit(key) {
  const url = new URL(base);
  url.searchParams.set("v", "0.13");
  url.searchParams.set("arrival", key);
  const res = await page.goto(url.href);
  assert(res.ok());
  console.log(key, res.status(), page.url());
}
async function arrival(key) {
  await visit(key);
  await page.waitForSelector("#next");
  assert.match(await line(), /bread/);
  await next(1);
  if (process.env.SHOTS) await frames(7);
  console.log(await line());
  assert.match(await line(), key === "A" ? /set a place/ : /his name/);
  await shot(key + "-welcome");
  await next(2);
  await page.waitForSelector("#goal");
  const c = await state(key);
  assert.equal(c.welcomeAs, key === "A" ? "masked" : "bare");
  assert.equal(c.turn, 0);
  assert.equal(c.suspicion, 0);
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
async function act(id, second = false) {
  await tap("#goal");
  await routes(id);
  await page.waitForSelector("#choices");
  console.log(id, await line());
  await shot(id);
  await tap(second ? "#stranger" : "#name");
  await page.waitForSelector("#next");
  console.log(await line());
  if (process.env.SHOTS) await frames(7);
  await shot(id + "-result");
  await next(1);
}
async function well() {
  await tap("#goal");
  await routes("trail");
  await page.locator("#places [data-id=well]").waitFor();
}
try {
  if (process.env.CHECK_LINKS) {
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
