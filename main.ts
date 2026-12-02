// Pitch the 1 kg High-Protein Pizza (make.fun): one short pitch for the
// 1 kg high-protein pizza recipe, at most 600 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One kilogram. One pizza. Zero excuses. Our high-protein pizza starts with a full kilo of slow-proofed, protein-fortified dough — crisp at the rim, soft as a pillow inside — loaded with smoky tomato, a double layer of mozzarella, grilled chicken, turkey pepperoni and a snowfall of parmesan: roughly 120 g of protein in a single pie. It eats like a cheat day and counts like a training day. Slice it for the family or keep it for leg day; either way, this is the first pizza your fitness app will congratulate you for.";

// Write the pitch verbatim so every run is byte-identical — one kilo,
// weighed twice, because the dough does not exaggerate.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
