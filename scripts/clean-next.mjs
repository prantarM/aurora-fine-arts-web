#!/usr/bin/env node
/**
 * Strips non-runtime build artifacts (.next/cache, .next/dev, and all *.map source maps)
 * from `.next/` to minimize deployment size for shared cPanel / LiteSpeed hosting.
 *
 * Usage:
 *   npm run clean:next
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const NEXT_DIR = path.resolve(__dirname, "..", ".next");

async function pathExists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

async function getDirSize(dirPath) {
  let total = 0;
  let entries;
  try {
    entries = await fs.readdir(dirPath, { withFileTypes: true });
  } catch {
    return 0;
  }

  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      total += await getDirSize(full);
    } else if (entry.isFile()) {
      const stat = await fs.stat(full);
      total += stat.size;
    }
  }
  return total;
}

async function deleteMapFiles(dirPath) {
  let deletedCount = 0;
  let freedBytes = 0;

  let entries;
  try {
    entries = await fs.readdir(dirPath, { withFileTypes: true });
  } catch {
    return { deletedCount, freedBytes };
  }

  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      const sub = await deleteMapFiles(full);
      deletedCount += sub.deletedCount;
      freedBytes += sub.freedBytes;
    } else if (entry.isFile() && entry.name.endsWith(".map")) {
      const stat = await fs.stat(full);
      await fs.unlink(full);
      deletedCount += 1;
      freedBytes += stat.size;
    }
  }

  return { deletedCount, freedBytes };
}

async function run() {
  if (!(await pathExists(NEXT_DIR))) {
    console.log("[clean:next] .next directory does not exist; nothing to clean.");
    return;
  }

  const sizeBefore = await getDirSize(NEXT_DIR);
  let freedBytes = 0;

  for (const dirName of ["cache", "dev"]) {
    const target = path.join(NEXT_DIR, dirName);
    if (await pathExists(target)) {
      const dirBytes = await getDirSize(target);
      await fs.rm(target, { recursive: true, force: true });
      freedBytes += dirBytes;
      console.log(
        `[clean:next] Removed .next/${dirName} (${(dirBytes / (1024 * 1024)).toFixed(2)} MB)`
      );
    }
  }

  const mapResult = await deleteMapFiles(NEXT_DIR);
  freedBytes += mapResult.freedBytes;
  console.log(
    `[clean:next] Deleted ${mapResult.deletedCount} .map file(s) (${(
      mapResult.freedBytes /
      (1024 * 1024)
    ).toFixed(2)} MB)`
  );

  const sizeAfter = await getDirSize(NEXT_DIR);
  console.log(
    `[clean:next] .next size: ${(sizeBefore / (1024 * 1024)).toFixed(2)} MB -> ${(
      sizeAfter /
      (1024 * 1024)
    ).toFixed(2)} MB (freed ${(freedBytes / (1024 * 1024)).toFixed(2)} MB)`
  );
}

run().catch((err) => {
  console.error("[clean:next] Failed:", err);
  process.exit(1);
});
