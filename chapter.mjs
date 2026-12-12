import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 844, height: 390 },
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
page.setDefaultTimeout(16000);
async function tap(id) {
  const link = await page.waitForSelector(id + ":not(:disabled)");
  const b = await link.boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function check(name) {
  console.log(name, await page.locator("body").innerText());
  if (process.env.SHOTS) {
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/i4-" + name + ".jpg", quality: 92 });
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
async function route(alt) {
  const checkScene = async (n) => {
    if (!alt) await check(n);
  };
  await check(alt ? "portrait" : "opening");
  await goal("Odysseus");
  await lines(3);
  await checkScene("athena");
  await lines(3);
  await goal("Odysseus");
  await checkScene("gifts");
  await lines(2);
  await goal("Athena");
  await lines(3);
  await checkScene("beggar");
  await lines(1);
  await goal("The farm");
  await check(alt ? "portraitDogs" : "dogs");
  await tap(alt ? "#stranger" : "#name");
  await checkScene("rescue");
  await lines(3);
  await goal("Odysseus");
  await lines(3);
  await check("identity" + Number(alt));
  await tap(alt ? "#stranger" : "#name");
  if (alt) {
    await lines(3);
    await goal("Odysseus");
    await check("alternate");
    await lines(1);
    await goal("Odysseus");
  }
  await lines(2);
  await goal("Odysseus");
  await lines(2);
  await checkScene("crossing");
  await lines(2);
  await checkScene("welcome");
  await lines(2);
  await goal("Telemachus");
  await lines(1);
  assert.equal((await page.textContent("#line")).includes("claims"), alt);
  await lines(2);
  await goal("Athena");
  await checkScene("visit");
  await lines(2);
  await goal("Telemachus");
  await lines(4);
  await checkScene("reunion");
  await lines(4);
  await lines(3);
  await tap("#journal");
  await check("journal" + Number(alt));
  assert.equal(await page.locator("summary").count(), 4);
  assert.equal(
    await page.locator("summary").filter({ hasText: "Diverged" }).count(),
    alt ? 2 : 0,
  );
  await page.locator("summary").first().tap();
  await check("account" + Number(alt));
  await tap("#close");
}
try {
  if (process.env.GAME_URL) await page.goto(process.env.GAME_URL);
  else await page.setContent(readFileSync("docs/index.html", "utf8"));
  await page.waitForSelector("canvas");
  await route(false);
  await tap("#pause");
  await tap("#restart");
  await page.setViewportSize({ width: 390, height: 844 });
  await route(true);
  assert.deepEqual(errors, []);
  console.log("Both routes passed");
} catch (e) {
  await check("error");
  throw e;
} finally {
  await browser.close();
}
