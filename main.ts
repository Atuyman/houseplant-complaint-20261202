// The Houseplant's Complaint, One Line — make.fun program/v1 entry.
// Writes the single text a houseplant sends its owner after a week
// without water to /output/entry.txt. Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day seven. The soil's dust, my leaves are paperwork, and you're still watering your excuses instead of me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
