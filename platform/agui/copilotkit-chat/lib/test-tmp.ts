// Test helper: a fresh directory under the OS temp dir, removed once the test file's tests are done. Without it
// every run left its directories in $TMPDIR (thousands a week on a shared scratch disk, 2026-12-22).
import { after } from "node:test";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const made: string[] = [];

// Registered on import, at the file's top level: a root hook, so it runs after the file's last test
after(() => Promise.all(made.map((dir) => fs.rm(dir, { recursive: true, force: true }))));

/** A new directory named `<prefix><random>` in os.tmpdir(), removed after the file's tests. */
export async function tmpDir(prefix: string): Promise<string> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), prefix));
  made.push(dir);
  return dir;
}
