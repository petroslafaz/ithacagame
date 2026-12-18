import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: process.env.SHOTS ? 1 : 0.6,
});
page.setDefaultTimeout(65000);
const errors = [];
page.on("pageerror", (e) => {
  console.error(e);
  errors.push(e);
});
const base = process.env.GAME_URL || "https://ithaca.test/ink/";
if (!process.env.GAME_URL)
  await page.route("https://ithaca.test/**", (r) =>
    r.fulfill({
      path: (process.env.FACE_OUT || "site") + "/index.html",
      contentType: "text/html",
    }),
  );
const shot = async (name) => {
  if (process.env.SHOTS)
    await page.screenshot({
      path: process.env.SHOTS + "/" + name + ".jpg",
      quality: 91,
    });
};
const tap = (selector) => page.locator(selector).tap();
const button = (name) => page.getByRole("button", { name, exact: true }).tap();
const read = (selector) => page.locator(selector).innerText();
const saves = () =>
  page.evaluate(() =>
    Object.fromEntries(
      Object.entries(localStorage).filter(([k]) => k.startsWith("ithaca-ink-")),
    ),
  );
const fit = async (width, height, name) => {
  await page.setViewportSize({ width, height });
  await page.evaluate(() => document.fonts.ready);
  assert(
    await page
      .locator("#panel")
      .evaluate(
        (p) =>
          p.scrollWidth <= p.clientWidth + 1 &&
          p.offsetWidth <= innerWidth &&
          p.offsetHeight <= innerHeight,
      ),
  );
  await shot(name);
};
try {
  const url = base + "?v=0.13.3&arrival=A";
  assert((await page.goto(url + "&desk=1")).ok());
  await page.waitForSelector("#desk");
  const initial = await saves();
  await fit(390, 844, "desk");
  await button("Design");
  assert.match(await read(".desk-content"), /shares her secret/);
  await button("No disguise");
  assert.match(await read(".desk-content"), /scar can convince/);
  await shot("design");
  await button("Disguised");
  await button("First choice");
  assert.match(await read(".desk-result"), /No one else heard/);
  await button("No disguise");
  assert.match(await read(".desk-result"), /farmhand heard/);
  await shot("choices");
  await button("Disguise later");
  assert.match(await read(".desk-card"), /familiar/);
  assert.match(await read(".desk-result"), /No one else heard/);
  await button("Tell a Cretan tale");
  assert.match(await read(".desk-result"), /Crete/);
  await button("Keep exploring");
  assert.match(await read(".desk-cost"), /Free.*3 left/);
  await fit(320, 568, "narrow");
  await fit(844, 390, "wide");
  await fit(1280, 800, "laptop");
  await page.setViewportSize({ width: 390, height: 844 });
  await button("Disguised");
  await button("Welcome");
  await button("Edit bread");
  const draft = "Just a little bread for my guest.";
  await page.locator(".desk-input").fill(draft);
  await page.keyboard.press("End");
  await page.keyboard.type(" Mjf");
  assert(await page.locator("#desk").isVisible());
  await page.locator(".desk-input").fill(draft);
  await shot("edit");
  await button("Apply");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await tap(".desk-copy");
  await page.waitForFunction(() =>
    document.querySelector(".desk-status").textContent.startsWith("Copied"),
  );
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "[Book 14 · bread] " + draft,
  );
  await button("Back to game");
  assert.equal(await read("#line"), draft);
  assert.deepEqual(await saves(), initial);
  await page.goto(url);
  await page.waitForSelector("#next");
  assert.equal(await read("#line"), draft);
  await tap("#pause");
  await tap("#openDesk");
  await button("Edit bread");
  await button("Restore");
  await button("Back to game");
  assert.match(await read("#line"), /Share my bread/);
  for (let i = 0; i < 3; i++) await tap("#next:enabled");
  await tap("#goal");
  await tap('#routes [data-id="farmer"]');
  await page.waitForSelector("#choices");
  assert.match(await read("#line"), /fire/);
  const before = await saves();
  await tap("#pause");
  await tap("#openDesk");
  await button("No disguise");
  await button("Back to game");
  assert.deepEqual(await saves(), before);
  await tap("#stranger");
  await page.waitForSelector("#next");
  assert.match(await read("#line"), /No one else heard/);
  const c = JSON.parse((await saves())["ithaca-ink-0133-A"]).chapter;
  assert.equal(c.word, "quiet");
  assert.equal(c.turn, 1);
  assert.equal(c.claim, "doubted");
  assert.deepEqual(errors, []);
  console.log(
    "Verified route previews, four sizes, local edits and restore, live reveal, save isolation.",
  );
} catch (e) {
  console.log((await read("body")).slice(0, 600));
  await shot("error");
  throw e;
} finally {
  await browser.close();
}
