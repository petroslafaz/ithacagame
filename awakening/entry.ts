import {
  freshChapter,
  advance,
  climbAhead,
  type Chapter,
} from "../src/story.ts";

export const shoreSlot = "ithaca-awakening-014";
export const islandSlot = shoreSlot + "-island";
export function arrival(stage: Chapter["stage"]) {
  const c = freshChapter(true, true);
  // Replay only completed conversations. Never accept arbitrary save data from a URL.
  for (const current of ["shore", "smile", "gifts", "disguise", "beggar"]) {
    if (stage === current && current !== "beggar" && current !== "smile") break;
    advance(c);
  }
  climbAhead(c);
  return c;
}
