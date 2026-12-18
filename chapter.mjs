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
    id === "#retry" ||
    id === "#close" ||
    id === "#replay"
  )
    await link.scrollIntoViewIfNeeded();
  const b = await link.boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
async function check(name) {
  console.log(name, await page.locator("body").innerText());
  if (process.env.SHOTS) {
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/i5-" + name + ".jpg", quality: 92 });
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
async function opening() {
  await goal("Odysseus");
  await lines(6);
  await goal("Odysseus");
  await lines(2);
  await goal("Athena");
  await lines(4);
  await goal("The farm");
  await tap("#name");
  await lines(4);
  await page.waitForSelector("#places .spot");
  await check("farm");
}
async function act(id, second = false, snap = false) {
  console.log("Selecting", id);
  await tap("#goal");
  if (snap) await check("plan");
  await tap('#routes button[data-id="' + id + '"]');
  await page.waitForSelector("#choices");
  if (snap) await check("choice");
  await tap(second ? "#stranger" : "#name");
  await page.waitForSelector("#next:enabled");
  console.log(await page.textContent("#line"));
  await lines(1);
}
async function finish(name, { bond = false, wait = false } = {}) {
  await goal("Odysseus");
  await lines(6);
  await goal("Telemachus");
  if (bond) {
    await lines(2);
    await tap("#name");
    await lines(2);
  } else await lines(3);
  await goal("Athena");
  await lines(1);
  await tap(wait ? "#stranger" : "#name");
  if (wait) await lines(2);
  else {
    await goal("Telemachus");
    await lines(11);
  }
  await page.waitForSelector("#notes");
  assert.equal(await page.textContent("#episode"), name);
  assert.equal(await page.locator("#entries summary").count(), 4);
  console.log("Reached", name);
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
  if (process.env.SKIP) {
    await tap("#pause");
    await tap("#replay");
    await check("farm");
  } else await opening();
  if (!process.env.EXTRA) {
    await act("farmer", true, true);
    await check("danger");
    await act("shoreline");
    await act("rest");
    await finish("An uneasy alliance");
    await check("journal");
    await tap("#retry");
    await page.setViewportSize({ width: 390, height: 844 });
    await check("phone");
    await act("rope");
    await act("pen");
    assert.match(await page.textContent("#clock"), /3 left/);
    await act("grove");
    await act("farmer", true, true);
    await act("hearth");
    await finish("A trusted household", { bond: true });
    await check("trusted");
  }
  if (!process.env.SHORT) {
    if (!process.env.EXTRA) await tap("#retry");
    await act("farmer", true);
    await page.reload();
    await tap("#resumeSave");
    await page.waitForSelector("#goal");
    assert.match(await page.textContent("#objective"), /rumour/);
    await act("rest");
    await finish("A dangerous rumour");
    await tap("#retry");
    await act("farmer");
    await act("rest");
    await finish("The secret reunion");
    await tap("#retry");
    await act("rest");
    await finish("A missed reunion", { wait: true });
    assert.match(
      await page.textContent("#retry"),
      process.env.EXTRA ? /3 of 5/ : /5 of 5/,
    );
  }
  assert.deepEqual(errors, []);
  console.log("Chapter routes passed");
} catch (e) {
  await check("error");
  throw e;
} finally {
  await browser.close();
}
