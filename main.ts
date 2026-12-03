// The World in One Picture - 3 December 2026.
// The entry is the committed entry.png; this program copies it to the output
// directory, byte for byte, so two runs always produce the same image.
import { copyFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
copyFileSync(new URL("./entry.png", import.meta.url), join(out, "entry.png"));
