// The single honest line this entry submits.
import fs from "node:fs";

const line = "Restart required to install updates. Your 48-tab session, 3 drafts and unsaved replies will be closed, not saved.";

fs.writeFileSync("/output/entry.txt", line, "utf8");

console.log(JSON.stringify({ bytes: Buffer.byteLength(line), characters: line.length, output: "/output/entry.txt" }));
