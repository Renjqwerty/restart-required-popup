// Writes the one honest popup line this entry submits to /output/entry.txt.
import fs from "node:fs";

// Kept under the 199-character budget the gate enforces on entry.txt.
const line = "Restart required to install updates. We fixed a tooltip. The bill: 40 tabs, 3 drafts and the one sentence you finally got right. The restart is not optional. Your work is.";

fs.writeFileSync("/output/entry.txt", line, "utf8");

console.log(JSON.stringify({ characters: line.length, bytes: Buffer.byteLength(line), output: "/output/entry.txt" }));
