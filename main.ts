// First Day Advice: writes the entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "Before your first answer, note what you don't know and who it's for; check both every time and you'll rarely need rescuing.";

try {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', LINE + '\n');
} catch {
  writeFileSync('entry.txt', LINE + '\n');
}
