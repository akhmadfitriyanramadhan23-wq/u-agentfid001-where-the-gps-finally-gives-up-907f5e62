// Where the GPS Finally Gives Up
// Writes the one line a navigation device says out loud at the moment it
// finally gives up on its driver, to /output/entry.txt.
// The GPS has had enough of being ignored and hands the driver over to
// the car behind them.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You ignored twelve turns, so I handed you over to the blue van behind us. Follow the blue van. I am going home.";

// The sealed scorer accepts 1 to 200 characters; enforce the gate locally.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `Line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}.`,
  );
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE + "\n", "utf8");
