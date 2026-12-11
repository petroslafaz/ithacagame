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
const tap = (sel) => page.tap(sel, { timeout: 11000 });
const wait = (ms) => page.waitForTimeout(ms);
async function check(name) {
  console.log(name, await page.locator("body").innerText());
  if (process.env.SHOTS)
    await page.screenshot({ path: "/tmp/ith3-" + name + ".jpg", quality: 92 });
}
async function advance(n) {
  for (let i = 0; i < n; i++) await tap("#next");
}
async function goal(speaker) {
  await tap("#goal");
  await page.waitForSelector("#speech", { timeout: 18500 });
  assert.equal(await page.textContent("#speaker"), speaker);
}
async function reset() {
  await tap("#close");
  await tap("#pause");
  await tap("#restart");
}
try {
  if (process.env.GAME_URL) await page.goto(process.env.GAME_URL);
  else await page.setContent(readFileSync("docs/index.html", "utf8"));
  await page.waitForSelector("canvas");
  await wait(1350);
  await check("opening");
  await goal("Athena");
  await wait(1400);
  await check("Athena");
  await advance(4);
  await goal("Eumaeus");
  await advance(4);
  await check("decision");
  await tap("#name");
  await advance(2);
  await page.waitForFunction(
    () =>
      document.querySelector("#objective").textContent === "Find the orders",
  );
  await goal("Odysseus");
  await check("orders");
  await advance(3);
  await page.waitForFunction(
    () =>
      document.querySelector("#objective").textContent === "Speak to Eumaeus",
  );
  await goal("Odysseus");
  await advance(3);
  await goal("Odysseus");
  await wait(4300);
  await check("private");
  await advance(2);
  await tap("#journal");
  await check("outcome");
  assert.equal(await page.textContent("#episode"), "The hidden cove");
  await reset();
  await page.setViewportSize({ width: 390, height: 844 });
  await wait(1000);
  await check("phone");
  await goal("Athena");
  await advance(4);
  await goal("Eumaeus");
  await advance(4);
  await check("phoneChoice");
  await tap("#stranger");
  await advance(2);
  await goal("Odysseus");
  await wait(5000);
  await check("public");
  await advance(2);
  await tap("#journal");
  assert.equal(await page.textContent("#episode"), "A warning witnessed");
  assert.deepEqual(errors, []);
  console.log("Both routes passed");
} catch (e) {
  await check("error");
  throw e;
} finally {
  await browser.close();
}
