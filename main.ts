import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I swear I rang at 7:00—in my dream you got up, made coffee, and thanked me, so I snoozed myself straight to 9:47.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
