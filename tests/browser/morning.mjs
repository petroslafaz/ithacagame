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
    id === "#jumpMorning" ||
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
    (process.env.VIEWS &&
      [
        "yard",
        "heifer",
        "olives",
        "arcade",
        "eagle",
        "prophet",
        "failed",
      ].includes(name))
  ) {
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/i9-" + name + ".jpg", quality: 92 });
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
  await select("banquet");
  await check("eagle");
  await lines(4);
  await tap("#name");
  await lines(1);
  await goal("Theoclymenus");
  await check("prophet");
  await lines(2);
  await tap("#name");
  await page.waitForSelector("#notes");
  assert.equal(await page.textContent("#episode"), expected);
  console.log("Reached", expected);
}
try {
  if (process.env.LEGACY) {
    const { freshChapter } = await import("../../src/story/story.ts");
    const { newVillage, atSpring, act } = await import("../../src/story/village.ts");
    const { palaceState, decideCourt, proceed } =
      await import("../../src/story/palace.ts");
    const village = newVillage("secret");
    atSpring(village, false);
    act(village, "gate");
    const palace = palaceState(village);
    proceed(palace);
    for (const id of ["door", "guests", "chief"]) decideCourt(palace, id);
    proceed(palace);
    proceed(palace, false);
    const { audienceState, decide19, advance19 } =
      await import("../../src/story/audience.ts");
    const audience = audienceState(palace);
    decide19(audience, "queen", false);
    advance19(audience, true);
    advance19(audience, false);
    advance19(audience, false);
    const chapter = {
      audience,
      ...freshChapter(),
      stage: "end",
      result: "secret",
      met: true,
      tale: true,
      village,
      palace,
    };
    await page.addInitScript(
      (data) => localStorage.setItem("ithaca-08", data),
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
    await tap("#enterMorning");
  } else {
    await tap("#pause");
    await tap("#jumpMorning");
  }
  await check("yard");
  if (process.env.POEM) {
    await select("mill", true);
    await lines(2);
    await select("drover");
    await lines(1);
    await finish("A place at the table");
    assert.equal(
      await page.locator("#entries summary").first().textContent(),
      "20 · Signs at dawn",
    );
  } else
    for (const lane of ["olives", "arcade"]) {
      if (lane === "arcade") {
        await page.setViewportSize({ width: 390, height: 844 });
        await tap("#enterMorning");
      }
      await select("mill");
      await lines(2);
      await select("heifer");
      await lines(1);
      await tap("#goal");
      await tap('#routes [data-id="' + lane + '"]');
      await page.waitForFunction(() =>
        document.querySelector("#objective").textContent.includes("Lead her"),
      );
      await check(lane);
      if (lane === "olives") {
        await page.reload();
        await tap("#resumeSave");
      }
      await goal("Philoetius");
      await lines(1);
      await tap("#stranger");
      await lines(1);
      await finish(
        lane === "olives" ? "An oath in secret" : "The hall on watch",
      );
      assert.equal(await page.locator("#entries summary").count(), 8);
    }
  assert.deepEqual(errors, []);
  console.log(
    process.env.POEM
      ? "Passed Book 20 route"
      : "Passed both lanes, replay and checkpoint",
  );
} catch (err) {
  await check("failed");
  throw err;
} finally {
  await browser.close();
}
