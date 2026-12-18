import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  page.on("pageerror", (e) => {
    console.log(e);
    errors.push(String(e));
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      console.log(m.text().slice(0, 1000));
      errors.push(m.text());
    }
  });
  if (process.env.GAME_URL) await page.goto(process.env.GAME_URL);
  else await page.setContent(readFileSync("site/index.html", "utf8"));
  async function check(name) {
    console.log(name, await page.locator("body").innerText());
    if (process.env.SHOTS)
      await page.screenshot({
        path: "/tmp/controls-" + name + ".jpg",
        quality: 95,
      });
  }
  await page.waitForSelector("canvas");
  await page.waitForTimeout(800);
  await check("shore");
  await page.tap("#audio");
  await page.tap("#sky");
  assert.equal(await page.getAttribute("#sky", "aria-pressed"), "true");
  await page.waitForTimeout(1400);
  await check("dusk");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1400);
  await check("portrait");
  assert(await page.isVisible("#marker"));
  const before = await page.locator("#marker").boundingBox();
  const session = await page.context().newCDPSession(page);
  const gesture = (type, span) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: span
        ? [
            { x: 195 - span, y: 425, id: 1 },
            { x: 195 + span, y: 425, id: 2 },
          ]
        : [],
    });
  await gesture("touchStart", 48);
  await gesture("touchMove", 80);
  await gesture("touchEnd", 0);
  await page.waitForTimeout(900);
  const after = await page.locator("#marker").boundingBox();
  assert(
    after && before && after.x < before.x - 18,
    "Pinch should bring the shepherd closer without moving the player",
  );
  await check("zoom");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
