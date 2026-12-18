import { entries, type Entry } from "../story/eumaeus";
import { resolve, yardOpening, listening, discoverWell } from "../story/farm";
import {
  advance,
  episode,
  welcomeStart,
  type Chapter,
  type Line,
} from "../story/story";
import "./desk.css";

const key = "ithaca-eumaeus-drafts-0133";
const drafts = new Map<string, string>();
try {
  for (const [id, text] of Object.entries(
    JSON.parse(localStorage.getItem(key) ?? "{}"),
  ))
    if (typeof text === "string" && text.trim() && text.length <= 160)
      drafts.set(id, text);
} catch {
  /* Private browsing can disable local storage. */
}

export function wording(line: Line) {
  const entry = entries.get(line);
  return entry && drafts.get(entry.id);
}

const routes = {
  masked: "Disguised",
  bare: "No disguise",
  late: "Disguise later",
};
type Route = keyof typeof routes;

function node<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  css: string,
  text = "",
) {
  const item = document.createElement(tag);
  item.className = css;
  item.textContent = text;
  return item;
}
function button(text: string, run: () => void, css = "") {
  const el = node("button", css, text);
  el.onclick = run;
  return el;
}

export function storyDesk(
  root: HTMLElement,
  live: Chapter,
  line: Line | undefined,
  repaint: () => void,
) {
  const current = line && entries.get(line);
  const actual =
    live.welcomeAs === "bare"
      ? live.guise === "late"
        ? "late"
        : "bare"
      : live.welcomeAs === "masked"
        ? "masked"
        : undefined;
  let route: Route = actual ?? "masked";
  let branch: "tale" | "reveal" | "leave" = "reveal";
  let tab: "script" | "choices" | "design" =
    current && ["fire", "voice", "olives", "bay"].includes(current.id)
      ? "choices"
      : "script";
  const title = node("h2", "", "Story desk");
  const status = node("div", "desk-status");
  status.setAttribute("role", "status");
  const content = node("div", "desk-content");
  const tabs = node("div", "desk-tabs");
  const picker = node("div", "desk-picker");
  const exit = button(
    "Back to game",
    () => root.closest("dialog")!.close(),
    "desk-return",
  );
  const copy = button(
    "Copy edits",
    async () => {
      const text = Array.from(
        drafts,
        ([id, words]) => "[Book 14 · " + id + "] " + words,
      ).join("\n");
      try {
        await navigator.clipboard.writeText(text);
        status.textContent =
          "Copied. Paste your edits into a message for review.";
      } catch {
        const area = node("textarea", "desk-export");
        area.readOnly = true;
        area.value = text;
        status.replaceChildren("Select and copy your edits.", area);
        area.focus();
        area.select();
      }
    },
    "desk-copy",
  );
  const foot = node("div", "desk-foot");
  foot.append(copy, exit);
  const summary = actual
    ? "Your run · " +
      routes[actual] +
      (live.word === "spread"
        ? " · Word reached town"
        : live.word === "overheard"
          ? " · Name overheard"
          : live.claim === "known"
            ? " · Eumaeus knows you"
            : live.claim === "doubted"
              ? " · Claim doubted"
              : live.tale
                ? " · Told a tale"
                : "")
    : "Farm preview · Your journey is paused";
  root.replaceChildren(
    node("small", "desk-kicker", "BOOK 14  /  THE FARM"),
    title,
    node("div", "desk-live", summary),
    picker,
    tabs,
    content,
    status,
    foot,
  );

  function edit(card: HTMLElement, entry: Entry) {
    const box = node("textarea", "desk-input");
    box.setAttribute("aria-label", "Edit line");
    box.maxLength = 160;
    box.value = drafts.get(entry.id) ?? entry.text;
    const controls = node("div", "desk-edits");
    const note = node(
      "div",
      "desk-note",
      "This browser only · Shared lines change across routes.",
    );
    function save(text: string) {
      if (!text.trim()) return;
      if (text.trim() === entry.text) drafts.delete(entry.id);
      else drafts.set(entry.id, text.trim());
      try {
        localStorage.setItem(key, JSON.stringify(Object.fromEntries(drafts)));
        status.textContent = drafts.has(entry.id)
          ? "Draft applied on this device."
          : "Original line restored.";
      } catch {
        status.textContent =
          "Storage unavailable. Changes apply to this page only.";
      }
      repaint();
      draw();
    }
    const apply = button("Apply", () => save(box.value), "desk-apply");
    box.oninput = () => {
      apply.disabled = !box.value.trim();
    };
    controls.append(
      button("Cancel", draw),
      button("Restore", () => save(entry.text)),
      apply,
    );
    card.replaceChildren(box, note, controls);
    box.focus();
    card.scrollIntoView({ block: "nearest" });
  }

  function card(entry: Entry, thought = false) {
    const item = node("div", "desk-card" + (thought ? " desk-thought" : ""));
    const active = current?.id === entry.id && route === actual;
    const label =
      (thought ? "Odysseus’s thoughts" : "Eumaeus") +
      (active ? " · Now" : "") +
      (drafts.has(entry.id) ? " · Draft" : "");
    const heading = node("div", "desk-heading");
    const editButton = button("Edit", () => edit(item, entry), "desk-edit");
    editButton.setAttribute("aria-label", "Edit " + entry.id);
    heading.append(node("span", "", label), editButton);
    item.append(
      heading,
      node("div", "desk-words", drafts.get(entry.id) ?? entry.text),
    );
    return item;
  }

  function draw() {
    picker.replaceChildren();
    tabs.replaceChildren();
    content.replaceChildren();
    copy.hidden = !drafts.size;
    copy.textContent = "Copy edits (" + drafts.size + ")";
    function switcher(
      container: HTMLElement,
      label: string,
      on: boolean,
      run: () => void,
    ) {
      const b = button(label, () => {
        status.replaceChildren();
        run();
        draw();
      });
      b.setAttribute("aria-pressed", String(on));
      container.append(b);
    }
    for (const id of Object.keys(routes) as Route[])
      switcher(picker, routes[id], route === id, () => (route = id));
    switcher(tabs, "Welcome", tab === "script", () => (tab = "script"));
    switcher(tabs, "First choice", tab === "choices", () => (tab = "choices"));

    // Play the real rules on an independent chapter. No checkpoint or clock writes.
    const c = welcomeStart(route === "masked" ? "masked" : "bare");
    const lines = episode(c).lines;
    advance(c);
    if (route === "late") {
      resolve(c, "shepherd", false);
      advance(c);
    }
    switcher(tabs, "Design", tab === "design", () => (tab = "design"));
    const opening = yardOpening(c)!;
    const why =
      route === "masked"
        ? "Eumaeus sees a stranger. The empty place shows his loyalty before you give your name."
        : route === "late"
          ? "He saw your face over bread. Athena’s disguise gets you past the farmhand, but Eumaeus remembers your voice."
          : "Eumaeus almost recognises his king. The farmhand is close enough to hear your name.";
    content.append(node("div", "desk-why", why));
    if (tab === "design") {
      const fire = structuredClone(c);
      const well = structuredClone(c);
      resolve(fire, "hearth", false);
      discoverWell(well);
      resolve(well, "well", true);
      const explain = (heading: string, detail: string) => {
        const item = node("div", "desk-rule");
        item.append(
          node("div", "desk-rule-name", heading),
          node("div", "", detail),
        );
        content.append(item);
      };
      content.append(node("div", "desk-cost", "If this is your first errand…")); // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
      explain(
        "By the fire · Ask about Penelope",
        fire.weaving
          ? "He shares her secret. You can tell Telemachus what his mother did."
          : "He questions your motives. Asking now raises suspicion.",
      );
      explain(
        "At the well · Give your name",
        well.claim === "known"
          ? "He remembers your face. In private, your scar can convince him immediately."
          : "The well gives you privacy. You still need to earn his trust before he’ll accept proof.",
      );
      explain(
        "In the yard · Give your name",
        listening(c)
          ? "The farmhand overhears. Stop him before the next errand or word reaches town." // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
          : "Only Eumaeus hears you. Without proof, he doubts the claim.",
      );
      const account = node("div", "desk-source");
      account.append(
        node("div", "desk-rule-name", "Homer · Book 14"),
        node(
          "div",
          "",
          "Eumaeus offers food to a disguised stranger who tells him a story about Crete.",
        ),
        node("div", "desk-rule-name", "Our adaptation"),
        node(
          "div",
          "",
          "The empty place, the listening farmhand and the early chance to prove your identity are inventions.",
        ),
      );
      content.append(account);
    } else if (tab === "script") {
      for (const l of lines)
        content.append(card(entries.get(l)!, l[2] === "thought"));
      content.append(
        button(
          "Explore the first choice  →",
          () => {
            tab = "choices";
            draw();
            root.closest("dialog")!.scrollTop = 0;
          },
          "desk-link",
        ),
      );
    } else {
      content.append(card(opening.entry));
      const choices = node("div", "desk-choices");
      switcher(
        choices,
        opening.tale.label,
        branch === "tale",
        () => (branch = "tale"),
      );
      switcher(
        choices,
        opening.reveal.label,
        branch === "reveal",
        () => (branch = "reveal"),
      );
      switcher(
        choices,
        "Keep exploring",
        branch === "leave",
        () => (branch = "leave"),
      );

      const reply =
        branch === "leave" ? null : resolve(c, "farmer", branch === "reveal");
      const consequence = node("div", "desk-result");
      consequence.append(
        node(
          "div",
          "desk-cost",
          "Preview · " +
            (c.turn ? "1 errand" : "Free") + // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
            " · " +
            (3 - c.turn) +
            " left",
        ),
      );
      if (reply) consequence.append(node("div", "desk-reply", reply));
      const reason = !reply
        ? "No promise made. You can return to this question."
        : c.word === "overheard"
          ? "Eumaeus doubts you. Spend the next errand elsewhere and word reaches town." // principles-ok: v0.13.3 wording predates the principles; remove when the farm is reworked
          : c.claim === "doubted"
            ? "Suspicion rises. You can still earn his trust and offer proof in private."
            : "He offers food and learns no name. You cannot try the same tale again.";
      consequence.append(node("div", "", reason));
      content.append(
        choices,
        consequence,
        node("div", "desk-note", "Preview only · Your save stays unchanged."),
      );
    }
  }
  draw();
}
