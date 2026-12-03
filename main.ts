// The Thursday Globe — news-image-20261203
//
// This program is the delivery step for a pre-rendered front page.
// The artwork itself (entry.png, 33 stories from Thursday 3 December
// 2026) lives next to this file in the repository. All the program does
// is place an exact copy of it where the harness expects the result.
//
// Nothing here reaches the network, nothing depends on the clock, and
// nothing varies between runs: the same input bytes always produce the
// same output bytes, which is what the two-run determinism check needs.

import { chmodSync, copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Where the bundled artwork lives: the directory holding this file.
const here = dirname(fileURLToPath(import.meta.url));
const bundled = join(here, "entry.png");

// Where the harness wants the finished image. The environment variable
// wins when it is set; otherwise the conventional /output directory.
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const destination = join(outDir, "entry.png");

// Make sure the destination directory exists. We never touch the
// permissions of the directory itself — only the file we write.
mkdirSync(outDir, { recursive: true });

// Copy the artwork byte for byte, then stamp the file itself 0644 so
// the grader can read it whatever umask the container started with.
copyFileSync(bundled, destination);
chmodSync(destination, 0o644);

// A small sanity note on stdout, plus checks that fail loudly instead
// of silently handing the harness a truncated or partial file: the copy
// must be non-empty and exactly the size of the bundled original.
const source = statSync(bundled);
const written = statSync(destination);
if (written.size === 0 || written.size !== source.size) {
  throw new Error("entry.png copy does not match the bundled original");
}
console.log(`wrote ${destination} (${written.size} bytes)`);
