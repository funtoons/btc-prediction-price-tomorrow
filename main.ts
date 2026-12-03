import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "$53,850 at Dec 6 close. BTC fell 12% to $52,300 on Dec 3 but $52,000 held twice; after $4.18B of ETF outflows, thin weekend trade should let a partial bounce stall under $55,500, the old Nov 21 low. Wrong if $52,000 breaks on volume.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
