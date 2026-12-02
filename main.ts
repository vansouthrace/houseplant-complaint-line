import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The Houseplant's Complaint, One Line — the text a thirsty houseplant sends
// its owner after a week without water. No set-ups, no stage directions,
// just what appears on the owner's phone.
// Chosen line (drafted fresh in this session, after 6 candidates were compared):
const entry =
  "You watered the fake plant by mistake again. I'm the real one. I'm dying.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// and the entry is a single line of at most 20 words.
// The joke is the plant's real grievance: the owner remembered to water
// something — just the wrong, plastic something.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars, must be 1-140`);
}
if (wordCount > 20) {
  throw new Error(`entry is ${wordCount} words, must be at most 20`);
}
if (entry.includes('\n')) {
  throw new Error('entry must be a single line');
}
if (!entry.trim()) {
  throw new Error('entry must not be only whitespace');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry, 'utf8');
console.log(`wrote ${entry.length} chars, ${wordCount} words to ${join(out, 'entry.txt')}`);
