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
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  if (process.env.OFFLINE) {
    await page.context().setOffline(true);
    await page.setContent(
      readFileSync(new URL("../../site/index.html", import.meta.url), "utf8"),
    );
  } else await page.goto(process.env.GAME_URL || "http://localhost:3000");
  await page.waitForSelector("canvas");
  const shot = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({ path: "/tmp/" + name + ".jpg", quality: 94 });
  };
  await page.waitForTimeout(750);
  await shot("beach-final");
  await page.tap("#marker");
  await page.waitForSelector("#speech");
  assert.equal(await page.textContent("#speaker"), "Odysseus");
  await page.tap("#next");
  assert.equal(await page.textContent("#speaker"), "Shepherd");
  await page.tap("#journal");
  assert.equal(await page.locator("summary").count(), 0);
  await page.tap("#close");
  await page.tap("#pause");
  await page.tap("#restart");
  await page.setViewportSize({ width: 1210, height: 736 });
  await page.keyboard.down("w");
  await page.waitForSelector("#speech");
  await page.keyboard.up("w");
  assert.match(await page.textContent("#line"), /business on the shore/);
  await page.keyboard.press("e");
  await page.keyboard.press("Escape");
  await page.waitForSelector("#menu");
  await page.tap("#restart");
  await page.keyboard.press("m");
  assert.equal(await page.getAttribute("#audio", "aria-pressed"), "true");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(600);
  await shot("portrait");
  assert.deepEqual(errors, []);
  console.log(
    "Passed movement, dialogue, journal, pause, restart, sound and resize checks.",
  );
} finally {
  await browser.close();
}
