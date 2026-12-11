// Writes the one honest popup line this entry submits to /output/entry.txt.
import fs from "node:fs";

// Kept under the 199-character budget the gate enforces on entry.txt.
const line = "Restart required to install updates. This closes 40 tabs, 3 unsaved drafts and the one sentence you finally got right. The update could wait. You cannot.";

fs.writeFileSync("/output/entry.txt", line, "utf8");

console.log(JSON.stringify({ characters: line.length, bytes: Buffer.byteLength(line), output: "/output/entry.txt" }));
