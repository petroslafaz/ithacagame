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
      readFileSync(new URL("./docs/index.html", import.meta.url), "utf8"),
    );
  } else await page.goto(process.env.GAME_URL || "http://localhost:3000");
  await page.waitForSelector("canvas");
  const shot = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({ path: "/tmp/" + name + ".jpg", quality: 94 });
  };
  await page.waitForTimeout(750);
  await shot("beach-final");
  // Tap beside Eumaeus so the walk and the conversation are separate actions.
  await page.touchscreen.tap(576, 121);
  await page.waitForFunction(() =>
    document.querySelector("#place").innerText.includes("Farm"),
  );
  await page.locator("#action").filter({ hasText: "Talk to Eumaeus" }).tap();
  assert.equal(await page.textContent("#speaker"), "Eumaeus");
  await page.waitForTimeout(850);
  await shot("farm-final");
  for (let i = 0; i < 3; i++) await page.tap("#next");
  await page.tap("#journal");
  assert.equal(await page.locator(".done").count(), 3);
  await page.tap("#close");
  await page.tap("#pause");
  await page.tap("#restart");
  await page.waitForFunction(() =>
    document.querySelector("#place").innerText.includes("Bay"),
  );
  await page.setViewportSize({ width: 1210, height: 736 });
  await page.keyboard.down("w");
  await page.waitForFunction(() =>
    document.querySelector("#place").innerText.includes("Farm"),
  );
  await page.keyboard.up("w");
  await page.keyboard.down("ArrowRight");
  await page.waitForFunction(
    () =>
      document.querySelector("#action").innerText.includes("Talk") &&
      !document.querySelector("#action").hidden,
  );
  await page.keyboard.up("ArrowRight");
  await page.keyboard.press("e");
  assert.equal(await page.textContent("#speaker"), "Eumaeus");
  await page.keyboard.press("Escape");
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
