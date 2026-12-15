import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One reusable formula: a verbatim LOCK (face + style + light) that never
// changes, fill-in slots that do, three scenes proving the lock holds,
// and a checklist that catches drift before it ships.
const lines = [
  "SAME FACE — Mara Voss",
  "LOCK (verbatim, never paraphrase): Mara Voss, 34, chin-length blunt copper bob, center part, freckles, green eyes, dark mole on left cheek, thin scar through right eyebrow, half-smile; matte gouache, dry-brush edges, flat shapes, teal/ochre/rust/cream only; low amber light from camera-left, shadows fall right, warm highlights, teal shade.",
  "TEMPLATE: [LOCK] + {scene} + {action} + {wardrobe} + {prop}; face 3/4 to camera, 4:5; character-ref 0.8, style-ref 0.6, seed 4217, guidance 6.5. Negative: new face, longer hair, mole on right, photoreal, neon, blue daylight.",
  "SCENES (only slots change): 1) rainy Lisbon tram stop, shaking wet umbrella, rust coat, paper map. 2) night observatory, adjusting brass telescope, teal sweater, notebook. 3) dawn bakery, dusting flour off apron, cream shirt, tray of rolls.",
  "CHECK: mole left, scar right? bob at chin? only 4 colors? light left, shadows right? Fail: reroll seed+1, character-ref +0.05; never edit LOCK to fix a scene.",
];
const entry = lines.join("\n");

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
