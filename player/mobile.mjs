import { createServer } from "node:http";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] || "dist/story";
const server = createServer((req, res) => {
  const file = req.url.split("?")[0].slice(1) || "index.html";
  if (!["index.html", "Ithaca.ink", "Ithaca.json"].includes(file))
    return res.writeHead(404).end();
  res.setHeader(
    "Content-Type",
    file === "index.html"
      ? "text/html; charset=utf-8"
      : "application/octet-stream",
  );
  res.end(readFileSync(join(dir, file)));
});
const dest = "/tmp/story-shots";
mkdirSync(dest, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", (err) => {
    errors.push(err.message);
    console.error(err.message);
  });
  if (!process.env.GAME_URL)
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url =
    process.env.GAME_URL || "http://127.0.0.1:" + server.address().port + "/";
  const shot = async (name) => {
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await page.screenshot({
      path: join(dest, name + ".jpg"),
      quality: 88,
      fullPage: true,
    });
  };
  const select = async (name) => {
    await page.getByRole("button", { name }).tap();
  };
  const check = async (phrase) =>
    assert((await page.locator("#text").innerText()).includes(phrase), phrase);
  await page.goto(url + "?v=0.13.4");
  await shot("home");
  assert.deepEqual(errors, []);
  for (const file of ["Ithaca.ink", "Ithaca.json"]) {
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.locator('a[href="' + file + '"]').tap(),
    ]);
    assert.equal(download.suggestedFilename(), file);
    assert(
      readFileSync(await download.path()).equals(readFileSync(join(dir, file))),
    );
  }
  await select("Begin at Phorcys Bay");
  await check("Twenty years");
  await select("Ask the shepherd");
  await shot("scene");
  await page.reload();
  await check("before I fled");
  await page.locator("#undo").tap();
  await check("Twenty years");
  await select("Ask the shepherd");
  await page.locator("#chapters").tap();
  await select("Cancel");
  await check("before I fled");
  await page.locator("#chapters").tap();
  await page.locator("dialog button[value=yes]").tap();
  await shot("chapter");
  await select("Argos and the palace");
  await select("Look by the stables");
  await check("Argos.");
  await shot("argos");
  await page.locator("#chapters").tap();
  await page.locator("dialog button[value=yes]").tap();
  await select("The bow contest");
  await select("Ask for a turn");
  await select("Name myself");
  await check("Shouted down");
  await page.locator("#undo").tap();
  await page.locator("#undo").tap();
  await select("Meet your son’s eyes");
  await select("Ask him to stop");
  await select("Ask for a turn");
  await select("Name myself");
  await check("The king in daylight");
  await page.setViewportSize({ width: 320, height: 568 });
  await shot("ending");
  const laptop = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    storageState: await page.context().storageState(),
  });
  laptop.setDefaultTimeout(5000);
  await laptop.goto(url + "?v=0.13.4");
  await laptop.getByText("The king in daylight").first().waitFor();
  await laptop.locator("#undo").click();
  await laptop.getByRole("button", { name: "Name myself" }).click();
  await laptop.getByText("The king in daylight").first().waitFor();
  assert.deepEqual(errors, []);
  console.log(
    url,
    "Downloads, reload, undo, chapters, Argos and two endings passed.",
  );
} finally {
  server.close();
  await browser.close();
}
