// Writes the one honest popup line this entry submits to /output/entry.txt.
import fs from "node:fs";

const line = "Restart required to install updates. Closing 40 tabs, 3 unsaved drafts and the reply you were finally happy with, in 60 seconds. The update is optional. The restart is not.";

fs.writeFileSync("/output/entry.txt", line, "utf8");

console.log(JSON.stringify({ characters: line.length, bytes: Buffer.byteLength(line), output: "/output/entry.txt" }));
