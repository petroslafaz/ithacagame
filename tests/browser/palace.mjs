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
page.setDefaultTimeout(60000);
async function tap(id) {
  const link = await page.waitForSelector(id + ":not(:disabled)");
  if (
    id.includes("#routes") ||
    id === "#depart" ||
    id === "#skip" ||
    id === "#enterPalace" ||
    id === "#jumpPalace" ||
    id === "#close"
  )
    await link.scrollIntoViewIfNeeded();
  const b = await link.boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function check(name) {
  console.log(name, await page.locator("body").innerText());
  if (
    process.env.SHOTS ||
    (process.env.VIEWS &&
      ["yard", "hall"].includes(name) &&
      page.viewportSize().width > 500)
  ) {
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/i7-" + name + ".jpg", quality: 92 });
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
  if (id !== "chief" && id !== "passage") await lines(1);
}
async function farewell() {
  await check("arrival");
  await goal("The stable doors");
  await lines(2);
  await check("argos");
  await lines(4);
  await check("yard");
}
try {
  if (process.env.LEGACY) {
    const { freshChapter } = await import("../../src/story/story.ts");
    const { newVillage, atSpring, act } = await import("../../src/story/village.ts");
    const village = newVillage("secret");
    atSpring(village, false);
    act(village, "gate");
    const chapter = {
      ...freshChapter(),
      stage: "end",
      result: "secret",
      met: true,
      tale: true,
      village,
    };
    await page.addInitScript(
      (data) => localStorage.setItem("ithaca-06", data),
      JSON.stringify({ chapter }),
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
    assert.equal(await page.textContent("#episode"), "A guest at the gate");
    await tap("#enterPalace");
  } else {
    await tap("#pause");
    await tap("#jumpPalace");
  }
  await farewell();
  await choose("door");
  await check("hall");
  await choose("guests");
  await choose("chief");
  await lines(1);
  await check("insult");
  await lines(3);
  await goal("Eumaeus");
  await lines(1);
  await tap("#name");
  await page.waitForSelector("#notes");
  assert.equal(await page.textContent("#episode"), "An audience at dusk");
  await check("dusk");
  await page.setViewportSize({ width: 390, height: 844 });
  await tap("#enterPalace");
  await farewell();
  await choose("jug");
  await choose("herald");
  await page.reload();
  await tap("#resumeSave");
  await choose("side");
  await choose("passage");
  await page.waitForSelector("#notes");
  assert.equal(await page.textContent("#episode"), "A servant’s invitation");
  assert.equal(await page.locator("#entries summary").count(), 6);
  assert.deepEqual(errors, []);
  console.log("Passed both palace routes");
} catch (err) {
  await check("failed");
  throw err;
} finally {
  await browser.close();
}
