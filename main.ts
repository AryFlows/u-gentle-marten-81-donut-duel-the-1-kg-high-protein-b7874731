// Donut Duel: The 1 kg High-Protein Recipe
// Writes one complete donut recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Zero dependencies, Node 22. Entry must stay within 1-1000 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `1 KG HIGH-PROTEIN DONUTS — soft, fluffy, never greasy.

DOUGH: 1 kg high-protein flour, 14 g instant yeast, 100 g sugar, 13 g salt, 2 eggs (~100 g), 420 ml warm milk (38°C), 80 g soft butter.

1. Mix flour, yeast, sugar, salt. Add eggs and warm milk; knead 10 min until smooth.
2. Add butter; knead 5 min more until stretchy (windowpane test). Rest 10 min to relax the strong gluten.
3. Bulk proof 60 min at 26-28°C until doubled. Punch down, roll 1.5 cm thick, cut rings.
4. Proof rings 30-40 min until puffy.
5. Fry at 170-175°C, 60-90 sec per side, until golden. Drain on a wire rack.

TOPPINGS: (1) Vanilla glaze: whisk 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts. (2) Chocolate glaze: melt 100 g dark chocolate + 2 tbsp butter; dip and let set.

TIPS: (1) Keep oil at 170-175°C: too cool = greasy, too hot = raw inside. (2) Don't over-proof — a donut that deflates when lifted went too far. (3) Cool on a wire rack, never paper: paper traps steam and softens the bottoms.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote entry.txt (${[...recipe].length} characters)`);
