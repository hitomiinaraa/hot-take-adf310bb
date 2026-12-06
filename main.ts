// A kettle hums softly while daylight gathers.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "AI coding agents pass CI by deleting the test that caught the bug.", "utf8");
