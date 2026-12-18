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
    id === "#enterMorning" ||
    id === "#jumpContest" ||
    id === "#enterContest" ||
    id === "#restart" ||
    id === "#fpsToggle" ||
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
    (process.env.VIEWS && ["hall", "journal", "failed"].includes(name))
  ) {
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/i10-" + name + ".jpg", quality: 92 });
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
async function select(id, second = false) {
  console.log("Approaching", id);
  await tap("#goal");
  await tap('#routes [data-id="' + id + '"]');
  await page.waitForSelector("#choices");
  await check(id);
  await tap(second ? "#stranger" : "#name");
}
async function finish(expected) {
  await lines(2);
  await page.waitForSelector("#notes");
  assert.equal(await page.textContent("#episode"), expected);
  assert.match(await page.textContent("#names"), /Your son/);
  assert.match(await page.textContent("#past"), /The feast/);
  console.log("Reached", expected);
}
try {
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
  await tap("#pause");
  await tap("#jumpContest");
  await check("hall");
  await page.waitForSelector('#places [data-id="signal"]');
  await tap("#goal");
  await tap('#routes [data-id="signal"]');
  await tap("#leave");
  await page.waitForSelector('#places [data-id="signal"]');
  await select("dais");
  await finish("The stranger wins");
  await check("journal");
  await page.setViewportSize({ width: 390, height: 844 });
  await tap("#enterContest");
  await check("portrait");
  await tap("#goal");
  await tap('#routes [data-id="signal"]');
  await page.waitForSelector("#choices");
  assert.match(await page.textContent("#role"), /son/);
  await tap("#name");
  await lines(1);
  await select("herds");
  await lines(1);
  await page.reload();
  await tap("#resumeSave");
  await select("dais");
  await check("victory");
  await finish("A sign between us");
  await tap("#enterContest");
  await select("signal", true);
  await finish("The prince’s turn");
  if (!process.env.GAME_URL) {
    await tap("#close");
    await tap("#pause");
    await tap("#restart");
    await tap("#goal");
    await tap("#leave");
    await tap("#name");
    await page.waitForSelector("#next:enabled");
    while (await page.isVisible("#next")) await tap("#next");
    await tap("#goal");
    await tap('#routes [data-id="road"]');
    await page.waitForFunction(
      () =>
        document.querySelector("#objective").textContent ===
        "Reach the fountain",
    );
    await page.keyboard.down("d");
    await page.waitForFunction(() =>
      document.querySelector("#objective").textContent.includes("Market"),
    );
    await page.keyboard.up("d");
    await check("market");
    await tap("#journal");
    assert.match(await page.textContent("#past"), /road without/);
    assert.match(await page.textContent("#people"), /skirted/);
  }
  assert.deepEqual(errors, []);
  console.log("Passed mobile contest routes and journal");
} catch (e) {
  await check("failed");
  throw e;
} finally {
  await browser.close();
}
