const fs = require("node:fs");

const line = "Family announcement: someone just opened me for the fourth time at 2 AM, so the leftover pizza now has its own fan club.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
