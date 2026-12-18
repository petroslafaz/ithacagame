import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const credits = ["Three", "Cinzel", "DM-Sans"]
  .map((name) => read("licenses/" + name + ".txt"))
  .concat(read("node_modules/inkjs/LICENSE.md"))
  .join("\n");
const built = read("dist/index.html");
const html = built
  .replace(
    /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+)">/,
    (_, path) => {
      const styles = read("dist" + path).replace(
        /url\((\/assets\/[^)]+)\)/g,
        (_, asset) => {
          const data = readFileSync("dist" + asset).toString("base64");
          return (
            "url(data:font/" + asset.split(".").pop() + ";base64," + data + ")"
          );
        },
      );
      return "<style>" + styles + "</style>";
    },
  )
  .replace(
    /<script type="module" crossorigin src="(\/assets\/[^"]+)"><\/script>/,
    (_, path) => {
      return (
        '<script type="module">\n' +
        read("dist" + path).replace(/<\/script/gi, "<\\/script") +
        "\n</script>"
      );
    },
  )
  .replace(
    "</body>",
    () =>
      '<template id="licenses">' +
      credits.replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
      "</template></body>",
  );
if (/(src="|href="|url\()\/assets\//.test(html))
  throw new Error("External asset reference");
const output = process.env.FACE_OUT || process.env.STRANGER_OUT || "site";
mkdirSync(output, { recursive: true });
writeFileSync(
  output + "/index.html",
  process.env.FACE_OUT ? html.replace("<body>", "<body data-face>") : html,
);
// A separate, self-contained entry point for the farm study.
if (process.env.FARM_OUT) {
  mkdirSync(process.env.FARM_OUT, { recursive: true });
  writeFileSync(
    process.env.FARM_OUT + "/index.html",
    html.replace("<body>", "<body data-farm>"),
  );
}
