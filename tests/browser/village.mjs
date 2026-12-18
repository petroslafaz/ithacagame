import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 844, height: 390 },
  deviceScaleFactor: process.env.SHOTS ? 1 : 0.6,
  hasTouch: true,
  isMobile: true,
});
const errors = [];
page.on("pageerror", (e) => {
  console.error(e);
  errors.push(e);
});
page.on("console", (m) => {
  if (m.type() === "error") {
    errors.push(m.text());
    console.error(m.text().slice(0, 160));
  }
});
page.setDefaultTimeout(30000);
async function tap(id) {
  const link = await page.waitForSelector(id + ":not(:disabled)");
  if (
    id.includes("#routes") ||
    id === "#depart" ||
    id === "#skip" ||
    id === "#close"
  )
    await link.scrollIntoViewIfNeeded();
  const b = await link.boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function check(name) {
  console.log(name, await page.locator("body").innerText());
  if (process.env.SHOTS) {
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/i6-" + name + ".jpg", quality: 92 });
  }
}
async function lines(n) {
  for (let i = 0; i < n; i++) {
    await page.waitForSelector("#next:enabled");
    await page.keyboard.press("e");
  }
}
async function goal(speaker) {
  await tap("#goal");
  await page.waitForSelector("#speech");
  assert.equal(await page.textContent("#speaker"), speaker);
}
async function choose(id, alternative = false) {
  console.log("Going to", id);
  await tap("#goal");
  await tap('#routes [data-id="' + id + '"]');
  await page.waitForSelector("#choices");
  await check(id);
  await tap(alternative ? "#stranger" : "#name");
  await page.waitForSelector("#next:enabled");
  await lines(1);
}
async function spring(challenge = false) {
  await goal("The road to town");
  await lines(2);
  await check("spring");
  await tap(challenge ? "#stranger" : "#name");
  await lines(1);
  await page.waitForSelector("#goal");
  await check("square");
}
async function verify(text) {
  await page.waitForSelector("#notes");
  assert.equal(await page.textContent("#episode"), text);
  assert.equal(await page.locator("#entries summary").count(), 5);
  console.log("Reached", text);
}
try {
  if (process.env.LEGACY) {
    const { freshChapter } = await import("../../src/story/story.ts");
    const chapter = {
      ...freshChapter(),
      stage: "end",
      result: "rumour",
      claim: "doubted",
      word: "spread",
      met: true,
      turn: 3,
    };
    const data = JSON.stringify({
      chapter,
      completed: ["rumour"],
      journeys: { rumour: chapter },
    });
    await page.addInitScript(
      (save) => localStorage.setItem("ithaca-05", save),
      data,
    );
  }
  if (process.env.GAME_URL) await page.goto(process.env.GAME_URL);
  else {
    await page.route("https://ithaca.test/**", (r) =>
      r.fulfill({
        contentType: "text/html",
        body: readFileSync("site/index.html", "utf8"),
      }),
    );
    await page.goto("https://ithaca.test/");
  }
  await page.waitForSelector("canvas");
  if (process.env.LEGACY) {
    await tap("#resumeSave");
    await tap("#goal");
    assert.equal(await page.textContent("#episode"), "A dangerous rumour");
    await tap("#depart");
    await check("road");
    await spring();
    await choose("crowd");
    await choose("flock");
    await verify("Among the flocks");
    await tap("#depart");
    await spring();
    await choose("gate");
    await verify("A watched arrival");
  } else {
    await tap("#pause");
    await tap("#skip");
    await check("road");
    await spring();
    await choose("water");
    await choose("loom");
    await choose("baker");
    await page.reload();
    await tap("#resumeSave");
    await check("market");
    await choose("kitchen");
    await verify("The servants’ door");
    await page.setViewportSize({ width: 390, height: 844 });
    await tap("#depart");
    await spring(true);
    await choose("crowd", true);
    await choose("gate");
    await verify("The village stands with you");
  }
  assert.deepEqual(errors, []);
} catch (e) {
  await check("error");
  throw e;
} finally {
  await browser.close();
}
