import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
  hasTouch: true,
  isMobile: true,
});
page.setDefaultTimeout(50000);
const errors = [];
page.on("pageerror", (err) => {
  console.log(err);
  errors.push(err);
});
const base = process.env.GAME_URL || "https://ithaca.test/stranger/";
if (!process.env.GAME_URL)
  await page.route("https://ithaca.test/**", (route) =>
    route.fulfill({
      path: (process.env.STRANGER_OUT || "site") + "/index.html",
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
      JSON.parse(localStorage.getItem("ithaca-stranger-012-" + key))?.chapter,
    key,
  );
async function visit(key) {
  const url = new URL(base);
  url.searchParams.set("v", "0.12");
  url.searchParams.set("trial", key);
  const res = await page.goto(url.href);
  assert(res.ok());
  await page.waitForSelector("#goal");
  await frames(4);
  assert.match(
    await page.locator("#objective").innerText(),
    /Ask the shepherd/i,
  );
  console.log(key, res.status(), page.url());
}
async function climb(key) {
  await tap("#goal");
  await tap("#leave");
  await page.waitForSelector("#choices");
  assert.match(await page.locator("#name").innerText(), /Crouch low/i);
  await tap("#name");
  await next(4);
  await page.waitForSelector("#goal");
  console.log(key, "arrived");
  assert.equal((await state(key)).guise, "bare");
  await frames(9);
  await shot(key + "-arrival");
  await frames(11);
  await shot(key + "-watch");
}
async function act(id, second = false) {
  await tap("#goal");
  await tap('#routes [data-id="' + id + '"]');
  await page.waitForSelector("#choices");
  console.log(id, await line());
  await shot(id);
  await tap(second ? "#stranger" : "#name");
  await page.waitForSelector("#next");
  console.log(await line());
  await next(1);
}
try {
  await visit("B");
  await shot("beach");
  await tap("#sky");
  await frames(10);
  await shot("beach-dusk");
  await tap("#sky");
  await climb("B");
  await tap("#sky");
  await frames(10);
  await shot("farm-dusk");
  await tap("#sky");
  await act("shepherd");
  assert.equal((await state("B")).turn, 0);
  assert.equal((await state("B")).guise, "late");
  await frames(5);
  await shot("late");
  await act("farmer", true);
  assert.equal((await state("B")).word, "quiet");
  await visit("A");
  assert.equal(await state("A"), undefined);
  await climb("A");
  await act("farmer", true);
  assert.equal((await state("A")).word, "overheard");
  await act("shepherd");
  await page.reload();
  await tap("#resumeSave");
  assert.equal((await state("A")).word, "overheard");
  await act("shoreline");
  assert.equal((await state("A")).word, "stopped");
  assert.equal((await state("B")).word, "quiet");
  assert.deepEqual(errors, []);
  console.log("Passed both visits, hearing, return, save isolation and reload");
} catch (e) {
  console.log((await page.locator("body").innerText()).slice(0, 550));
  await shot("error");
  throw e;
} finally {
  await browser.close();
}
