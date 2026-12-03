// news-image-20261203 — deterministic entry publisher.
//
// Copies the pre-rendered entry.png (sitting next to this file) to
// /output/entry.png, byte for byte. No generation, no randomness, no
// network: the same input always produces the same output bytes.
import { chmodSync, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Expected sha256 of entry.png (and therefore of the copied output).
const EXPECTED_SHA256 =
  "36211ec488d1d60af9cac1ed50e0615ccb0a05c33ecaad7211e865bf40c66166";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const DEST_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const DEST = join(DEST_DIR, "entry.png");

mkdirSync(DEST_DIR, { recursive: true });
copyFileSync(SRC, DEST);
chmodSync(DEST, 0o644);

// Verify the copy is byte-identical to the expected entry image.
const actualSha256 = createHash("sha256")
  .update(readFileSync(DEST))
  .digest("hex");
if (actualSha256 !== EXPECTED_SHA256) {
  console.error(
    `sha256 mismatch: expected ${EXPECTED_SHA256}, got ${actualSha256}`
  );
  process.exit(1);
}

console.log(`Wrote ${DEST} (sha256 ${actualSha256})`);
