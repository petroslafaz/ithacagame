import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { join } from "node:path";
import { mkdirSync } from "node:fs";
import { arrival } from "./entry.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const base = process.env.PUBLIC || "https://test.local/awakening/";
const errors = [];
const dest = process.env.SHOTS || "dist/check";
mkdirSync(dest, { recursive: true });
async function open(width = 390, height = 844) {
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  if (!process.env.PUBLIC)
    await page.route(base + "**", (route) => {
      let file = new URL(route.request().url()).pathname.slice(11);
      if (!file || file.endsWith("/")) file += "index.html";
      return route.fulfill({ path: join("awakening/dist", file) });
    });
  page.on("pageerror", (e) => {
    console.log(e.message);
    errors.push(e.message);
  });
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text().slice(0, 100));
  });
  page.setDefaultTimeout(85000);
  await page.goto(base);
  return page;
}
async function run(masked) {
  const p = await open();
  const shot = async (name) =>
    p.screenshot({ path: join(dest, name + ".jpg"), quality: 95 });
  const tap = async (id) => p.locator("#" + id).tap();
  await p.waitForFunction(() => document.fonts.status === "loaded");
  if (!masked) await shot("cover");
  await tap("begin");
  await p.waitForSelector("#card");
  assert.match(await p.innerText("#card"), /Where have they/);
  if (!masked) await shot("awake");
  await tap("card");
  await p.waitForSelector("#action");
  if (masked) {
    for (const [label, n] of [
      ["Ask the shepherd", 6],
      ["Hide the gifts", 2],
      ["Return to Athena", 4],
    ]) {
      console.log(label);
      await p.locator("#action", { hasText: label }).evaluate((b) => b.click());
      await p.waitForSelector("#card");
      await p.locator("#card").evaluate((el, n) => {
        for (let i = 0; i < n; i++) el.click();
      }, n);
    }
    await p.waitForSelector("#action");
    await shot("masked");
    await tap("action");
  } else {
    await p.evaluate(() => {
      document.querySelector("#book").click();
      document.querySelector("#back").click();
    });
    await p.evaluate(() => {
      for (const id of ["pause", "counter", "back"])
        document.getElementById(id).click();
    });
    await p.waitForSelector("#fps");
    await p.reload();
    await tap("resume");
    await p.waitForSelector("#action");
    await shot("walk");
    await p.touchscreen.tap(279, 285);
  }
  console.log("climbing");
  await p.waitForURL("**/island/?from=*");
  console.log(p.url());
  assert.equal(
    new URL(p.url()).searchParams.get("from"),
    masked ? "dogs" : "shore",
  );
  await p.waitForSelector("#speech:not([hidden])");
  assert.match(
    await p.innerText("#speech"),
    masked ? /drop staff/ : /Crouch low/,
  );
  await shot(masked ? "farm-masked" : "farm-bare");
  await p.close();
}
try {
  assert.equal(arrival("disguise").giftsHidden, true);
  assert.equal(arrival("gifts").suspicion, 1);
  assert.equal(arrival("dogs").guise, "masked");
  for (const m of [false, true]) await run(m);
  assert.deepEqual(errors, []);
  console.log("Both arrivals passed");
} finally {
  await browser.close();
}
