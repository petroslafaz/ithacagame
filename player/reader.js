const byId = (id) => document.getElementById(id);
const storageKey = "ithaca-story-0134";
const story = new inkjs.Story(JSON.parse(byId("source").textContent));
let path = [],
  words = "",
  last = "",
  heading = "";
const scene = () => story.currentChoices[0]?.sourcePath.split(".")[0];
const next = () => {
  words = story.ContinueMaximally().trim();
  for (const line of words.split("\n")) {
    if (/^1[345679] · |^2[01] · /.test(line)) heading = line;
  }
  if (scene() === "bread" && !heading) heading = "14 · The swineherd";
};
function advance(i) {
  last = story.currentChoices[i].text;
  story.ChooseChoiceIndex(i);
  next();
}
function replay() {
  story.ResetState();
  heading = last = "";
  next();
  for (const i of path) advance(i);
}
function play(i) {
  path.push(i);
  advance(i);
  display();
}
function addLine(kind, text) {
  const p = document.createElement("p");
  p.className = kind;
  p.textContent = text;
  byId("text").append(p);
  return p;
}
function option(text, callback) {
  const b = document.createElement("button");
  b.textContent = text;
  if (
    /^(Keep exploring|Leave it|Journal ·|Homer’s account|Look around)/.test(
      text,
    )
  )
    b.className = "secondary";
  b.onclick = callback;
  byId("choices").append(b);
}
function display() {
  const home = scene() === "contents",
    chapters = scene() === "chapters";
  document.body.classList.toggle("cover", home);
  byId("undo").disabled = !path.length;
  byId("chapters").textContent = chapters ? "Start over" : "Chapters";
  byId("eyebrow").textContent = home
    ? "The Odyssey  /  Books 13–21"
    : chapters
      ? "Chapter select"
      : heading || "Story edition";
  byId("choices").replaceChildren();
  byId("text").replaceChildren();
  if (home) {
    const title = document.createElement("h1");
    title.textContent = "Ithaca";
    byId("text").append(title);
  } else if (!chapters && last) addLine("last", last);
  for (const line of words.split("\n")) {
    if (!line || line === "ITHACA" || line === heading) continue;
    const match = /^([^·]{1,32}) · (.+)$/.exec(line);
    if (match) {
      const p = addLine(match[1].includes("thinks") ? "inner" : "", match[2]);
      const label = document.createElement("b");
      label.textContent = match[1];
      p.prepend(label);
    } else
      addLine(line.length < 42 && !/[.?!…]$/.test(line) ? "title" : "", line);
  }
  for (const c of story.currentChoices) option(c.text, () => play(c.index));
  if (!story.currentChoices.length) option("Begin again", () => restart(false));
  try {
    localStorage.setItem(storageKey, JSON.stringify(path));
    byId("save").textContent = home
      ? "Play the story without the 3D world. Your choices save here."
      : "Saved in this browser";
  } catch {
    byId("save").textContent = "Saving unavailable in this browser";
  }
  window.scrollTo(0, 0);
}
function restart(chapters) {
  path = chapters ? [1] : [];
  replay();
  display();
}
byId("chapters").onclick = () => {
  const jump = scene() !== "chapters";
  if (path.length < 2) return restart(jump);
  const dialog = byId("confirm");
  dialog.returnValue = "";
  dialog.onclose = () => {
    if (dialog.returnValue === "yes") restart(jump);
  };
  dialog.showModal();
};
byId("undo").onclick = () => {
  path.pop();
  replay();
  display();
};
try {
  path = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (!Array.isArray(path) || !path.every(Number.isInteger)) path = [];
  replay();
} catch {
  path = [];
  replay();
}
display();
