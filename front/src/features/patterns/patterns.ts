/**
 * Patterns shown on /patterns. One character per cell:
 * `#` hidden, `F` known mine, `_` revealed (its number does not matter), a digit = the clue.
 * `walls`: the picture stops at a wall on this side. Without a wall, hidden cells go on outside.
 */
export type Pattern = {
  id: string;
  rows: string[];
  walls?: ("left" | "right")[];
};

export const PATTERN_GROUPS: { id: string; patterns: Pattern[] }[] = [
  {
    id: "basics",
    patterns: [
      { id: "corner-1", rows: ["##_", "##_", "__1"] },
      { id: "all-mines", rows: ["###", "_3_"] },
      { id: "all-found", rows: ["#F#", "_1_"] },
      { id: "hole", rows: ["###", "1#_", "_1_"] },
    ],
  },
  {
    id: "edge",
    patterns: [
      { id: "1-1-wall", rows: ["###", "11_"], walls: ["left"] },
      { id: "1-1-open", rows: ["_###", "_11_"] },
      { id: "1-2", rows: ["####", "_12_"] },
      { id: "1-2-1", rows: ["#####", "_121_"] },
      { id: "1-2-2-1", rows: ["######", "_1221_"] },
      { id: "2-3", rows: ["####", "_23_"] },
      { id: "2-1-2", rows: ["#####", "_212_"] },
      { id: "2-1-1-2", rows: ["######", "_2112_"] },
      { id: "2-2-wall", rows: ["###", "22_"], walls: ["left"] },
      { id: "1-1-2-wall", rows: ["####", "112_"], walls: ["left"] },
      { id: "1-1-1-1-2", rows: ["#######", "_11112_"] },
    ],
  },
  {
    id: "corners",
    patterns: [
      { id: "1-1-turn", rows: ["_###", "_11#", "___#"] },
      { id: "1-4-turn", rows: ["####", "_14#", "___#"] },
      { id: "1-3-1-corner", rows: ["####", "_13#", "__1#", "___#"] },
      { id: "2-2-2-corner", rows: ["####", "_22#", "__2#", "___#"] },
      { id: "1-2-1-corner", rows: ["###_", "_12#", "__1#", "___#"] },
    ],
  },
  {
    id: "across",
    patterns: [
      { id: "1-1-across", rows: ["__1_", "_###", "_1__"] },
      { id: "1-2-across", rows: ["__2_", "_###", "_1__"] },
    ],
  },
  {
    id: "reduction",
    patterns: [
      { id: "2-1-reduced", rows: ["F###", "_21_"] },
      { id: "2-2-reduced", rows: ["F###", "_22_"] },
      { id: "2-3-2-reduced", rows: ["#####", "_232_", "__F__"] },
      { id: "2-3-3-2-reduced", rows: ["######", "_2332_", "_F__F_"] },
    ],
  },
];

/** No logic can solve this one: a real 50/50. */
export const GUESS_PATTERN: Pattern = {
  id: "guess",
  rows: ["##", "11"],
  walls: ["left", "right"],
};
