import { mkdirSync, writeFileSync } from "node:fs";

const entry = `My smart fridge just emailed me a performance review: apparently I open it at 2am, stare, and close it like it owes me answers.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
