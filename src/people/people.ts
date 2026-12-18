import type { Chapter } from "../story/story.ts";

// Names are introduced by episode. Keep the shepherd's identity private.
const cast: Record<string, [number, string]> = {
  Odysseus: [13, "You · King of Ithaca"],
  Penelope: [13, "Your wife · Queen of Ithaca"],
  Telemachus: [13, "Your son · Prince of Ithaca"],
  Athena: [14, "Goddess who guides you"],
  Eumaeus: [14, "Your swineherd"],
  Melanthius: [17, "Goatherd who serves the suitors"],
  Eurymachus: [17, "One of the leading suitors"],
  Argos: [18, "Your old hound"],
  Antinous: [18, "Leader of the suitors"],
  Phemius: [18, "The palace bard"],
  Medon: [18, "The palace herald"],
  Melantho: [19, "Palace maid close to Eurymachus"],
  Eurycleia: [19, "Your childhood nurse"],
  Philoetius: [20, "Your cowherd"],
  Ctesippus: [20, "A suitor at the feast"],
  Theoclymenus: [20, "Seer travelling with your son"],
};
export const role = (speaker: string) => cast[speaker]?.[1] || "";
export function dramatis(c: Chapter, book: number) {
  const through = c.palace && book === 17 ? 18 : book;
  return Object.entries(cast)
    .filter(
      ([name, [first]]) =>
        first <= through || (name === "Athena" && c.stage !== "shore"),
    )
    .map(([name, [, description]]) => [name, description])
    .concat(
      [
        [
          "The suitors",
          "Men competing to marry Penelope. They live off your household while you are away.",
        ],
      ],
      book >= 19
        ? [["Aethon", "The name you can borrow for your story about Crete."]]
        : [],
    );
}
