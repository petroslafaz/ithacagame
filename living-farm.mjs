import { chromium } from "playwright-core";
import { readFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  isMobile: true,
  deviceScaleFactor: process.env.SHOTS ? 1 : 0.6,
});
const errors = [];
page.on("pageerror", (e) => {
  errors.push(e);
  console.error(e);
});
const dir = process.env.SHOTS;
if (dir) mkdirSync(dir, { recursive: true });
const state = () =>
  page.evaluate(
    () => JSON.parse(localStorage.getItem("ithaca-living-farm-011")).chapter,
  );
const tap = async (s) => page.locator(s).tap();
const wait = (s) => page.locator(s).waitFor({ state: "visible" });
const text = (s) => page.locator(s).textContent();
async function shot(id) {
  if (!dir) return;
  await page.waitForTimeout(1250);
  await page.screenshot({ path: dir + "/" + id + ".jpg", quality: 94 });
}
async function go(id) {
  console.log("Go", id);
  await tap("#goal");
  await tap('#routes [data-id="' + id + '"]');
  await wait(
    id === "trail" ? '#action[data-label="Speak by the well"]' : "#choices",
  );
}
async function act(id, second = false) {
  await go(id);
  await choose(second);
}
async function choose(second) {
  await tap(second ? "#stranger" : "#name");
  await wait("#next");
  console.log(await text("#line"));
  await tap("#next");
}
async function replay() {
  await tap("#pause");
  await tap("#replay");
  await wait("#goal");
  assert.equal((await state()).turn, 0);
}
try {
  if (!process.env.GAME_URL)
    await page.route("https://ithaca.test/**", (r) =>
      r.fulfill({
        contentType: "text/html",
        body: readFileSync("site/index.html"),
      }),
    );
  await page.goto(process.env.GAME_URL || "https://ithaca.test/?farm=1");
  await wait("#goal");
  await shot("start");
  assert.ok((await page.locator("#places .spot:visible").count()) <= 2);
  await page.evaluate(() => localStorage.setItem("ithaca-010", "original"));
  await go("farmer");
  await shot("witness");
  await tap("#leave");
  await go("trail");
  assert.equal((await state()).turn, 0);
  await shot("terrace");
  await tap("#action");
  await wait("#choices");
  await shot("alone");
  await tap("#leave");
  assert.equal((await state()).turn, 0);
  await page.reload();
  await wait("#goal");
  assert.equal((await state()).foundWell, true);
  assert.equal(await text("#place"), "Olive Well");
  await act("well", true);
  const quiet = await state();
  assert.equal(quiet.word, "quiet");
  assert.equal(quiet.claim, "doubted");
  await shot("quiet");
  await replay();
  await act("farmer", true);
  assert.equal((await state()).word, "overheard");
  await shot("public");
  await act("grove");
  assert.equal((await state()).word, "spread");
  await shot("watched");
  await replay();
  await page.setViewportSize({ width: 844, height: 390 });
  await shot("farm");
  await act("rope");
  await act("pen");
  await go("trail");
  await shot("trail");
  assert.equal((await state()).turn, 0);
  await go("well");
  assert.match(await text("#stranger"), /scar/);
  await shot("scar");
  await choose(true);
  assert.equal((await state()).claim, "known");
  assert.equal((await state()).word, "quiet");
  await shot("bread");
  await act("grove");
  await tap("#goal");
  await tap("#routes [data-id=trail]");
  await page.locator("#place").filter({ hasText: "Olive Well" }).waitFor();
  await shot("return");
  await act("rest");
  assert.equal((await state()).stage, "cloak");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("ithaca-010")),
    "original",
  );
  assert.deepEqual(errors, []);
  console.log("Living farm passed");
} catch (e) {
  console.error(await page.locator("body").innerText());
  await shot("failed");
  throw e;
} finally {
  await browser.close();
}
