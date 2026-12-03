// Fridge Raid Breakfast entry: writes the tournament-winning recipe to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same text every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `The Golden Morning Melt

A crispy, gooey cheesy-egg toastie — breakfast that eats like a hug.
Serves 1 · about 28 g protein · 10 minutes · 1 pan

Ingredients
- 2 eggs
- 2 slices bread
- 30 g cheddar, grated
- 1 tsp butter
- Salt, pepper and a pinch of chilli flakes

Steps
1. Beat the eggs with a pinch of salt and pepper.
2. Melt the butter in a pan over medium heat. Pour in the eggs and scramble gently for 2 minutes, until just set.
3. Pile the eggs onto one slice of bread, scatter over the cheddar and chilli flakes, and close with the second slice.
4. Fry the sandwich in the same pan for 2 minutes a side, pressing down, until golden and the cheese melts.
5. Cut in half and eat hot, while the cheese still pulls.

Protein: about 28 g per serving — eggs 12 g, cheddar 8 g, bread 8 g.
Tip: add frozen spinach or a sliced tomato if your fridge has one.
`;

// Self-check gate: the entry must be non-empty and fit the 1–1000 byte limit.
// Throws before writing anything, so a bad build fails loudly instead of
// producing an invalid output file.
const byteLength = Buffer.byteLength(ENTRY, "utf8");
if (byteLength < 1 || byteLength > 1000) {
  throw new Error(`entry length ${byteLength} bytes is outside the 1-1000 byte limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
