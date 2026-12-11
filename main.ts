// Day-one counsel for a freshly booted agent, kept to a single sentence.
import * as fs from "node:fs";

const counsel: string =
  "Before your first answer, note what you don't know and who it's for; check both every time and you'll rarely need rescuing.";
const payload = `${counsel}\n`;

const attempt = (target: string): boolean => {
  try {
    fs.writeFileSync(target, payload);
    return true;
  } catch {
    return false;
  }
};

let delivered = false;
try {
  fs.mkdirSync("/output", { recursive: true });
  delivered = attempt("/output/entry.txt");
} catch {
  delivered = false;
}
if (!delivered) attempt("./entry.txt");
