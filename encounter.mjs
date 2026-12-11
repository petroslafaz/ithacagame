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
  else await page.setContent(readFileSync("docs/index.html", "utf8"));
  async function check(name) {
    console.log(name, await page.locator("body").innerText());
    if (process.env.SHOTS)
      await page.screenshot({ path: "/tmp/v2-" + name + ".jpg", quality: 95 });
  }
  await page.waitForSelector("canvas");
  await page.waitForTimeout(800);
  await check("shore");
  await page.tap("#audio");
  await page.tap("#sky");
  assert.equal(await page.getAttribute("#sky", "aria-pressed"), "true");
  await page.waitForTimeout(1400);
  await check("dusk");
  await page.tap("#hound", { timeout: 6000 });
  await page.waitForSelector("#speech");
  await page.waitForTimeout(1000);
  await check("dog");
  assert.match(await page.textContent("#line"), /Argos/);
  await page.tap("#next");
  await page.tap("#next");
  await page.waitForTimeout(1400);
  await check("follow");
  await page.touchscreen.tap(558, 116);
  await page.waitForFunction(
    () => document.querySelector("#place").innerText.includes("Farm"),
    null,
    { timeout: 16000 },
  );
  await page.waitForTimeout(1300);
  await check("arrival");
  if (!(await page.isVisible("#speech")))
    await page.tap("#action", { timeout: 6000 });
  await page.waitForTimeout(1100);
  await check("farm");
  assert.match(await page.textContent("#line"), /Argos/);
  for (let i = 0; i < 3; i++) await page.tap("#next");
  await page.tap("#journal");
  assert.equal(await page.locator(".done").count(), 5);
  await page.tap("#close");
  await page.tap("#pause");
  await page.tap("#restart");
  await page.tap("#sky");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1400);
  await check("portrait");
  assert(await page.isVisible("#hound"));
  const before = await page.locator("#hound").boundingBox();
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
  const after = await page.locator("#hound").boundingBox();
  assert(
    after && before && after.x > before.x + 18,
    "Pinch should bring the hound closer without moving the player",
  );
  await check("zoom");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
