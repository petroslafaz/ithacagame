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
    id === "#enterNight" ||
    id === "#jumpNight" ||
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
      ["night", "queen", "scar", "portrait"].includes(name) &&
      (name === "night" || page.viewportSize().width < 500))
  ) {
    await page.waitForTimeout(850);
    await page.screenshot({ path: "/tmp/i8-" + name + ".jpg", quality: 92 });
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
async function interview(second = false) {
  await select("queen", second);
  await lines(1);
  await page.waitForSelector("#choices");
  await tap("#stranger");
  await lines(1);
  await goal("Eurycleia");
  await lines(1);
  await check("scar");
  await lines(2);
  await page.waitForSelector("#choices");
  await tap("#name");
  await lines(1);
  await goal("Penelope");
  await lines(2);
  await tap("#name");
  await page.waitForSelector("#notes");
  console.log("Ending", await page.textContent("#episode"));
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
    const chapter = {
      ...freshChapter(),
      stage: "end",
      result: "secret",
      met: true,
      tale: true,
      village,
      palace,
    };
    await page.addInitScript(
      (data) => localStorage.setItem("ithaca-07", data),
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
  assert(await page.isHidden("#fps"));
  await tap("#pause");
  await tap("#fpsToggle");
  assert.equal(await page.getAttribute("#fpsToggle", "aria-pressed"), "true");
  if (process.env.LEGACY) {
    await tap("#resume");
    await tap("#resumeSave");
    await tap("#goal");
    await tap("#enterNight");
  } else await tap("#jumpNight");
  await page.waitForFunction(() =>
    /^[1-9]\d* FPS$/.test(document.querySelector("#fps").textContent),
  );
  await check("night");
  await select("thread");
  await lines(1);
  await page.reload();
  await tap("#resumeSave");
  await page.waitForFunction(() =>
    /^[1-9]\d* FPS$/.test(document.querySelector("#fps").textContent),
  );
  assert(await page.isVisible("#fps"));
  await select("maid");
  await lines(1);
  await interview();
  assert.equal(await page.textContent("#episode"), "A promise at dawn");
  assert.equal(await page.locator("#entries summary").count(), 7);
  await page.setViewportSize({ width: 390, height: 844 });
  await tap("#enterNight");
  await check("portrait");
  await page.keyboard.press("f");
  assert(await page.isHidden("#fps"));
  await interview(true);
  assert.equal(await page.textContent("#episode"), "A whisper on the stairs");
  assert.deepEqual(errors, []);
  console.log("Passed both night routes and frame counter checks");
} catch (err) {
  await check("failed");
  throw err;
} finally {
  await browser.close();
}
