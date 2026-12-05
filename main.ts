import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "I clicked prod because staging was slow, please say the backups are real.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), `${text}\n`, "utf8");
