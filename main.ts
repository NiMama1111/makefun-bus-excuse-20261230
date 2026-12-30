import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync(process.env.MAKEFUN_OUTPUT_DIR || "/output", { recursive: true });
const line = "Sorry, I saw you waving but my mirror was busy checking whether that pigeon was about to overtake me, and by the time it decided not to, your stop was already in my past.";
writeFileSync(`${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/entry.txt`, line + "\n");
console.log(line);
