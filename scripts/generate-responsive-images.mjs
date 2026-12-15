#!/usr/bin/env node
/**
 * Static responsive WebP generator for Aurora Fine Arts.
 *
 * Reads original 1400x1045 master WebP files from `assets-raw/` and outputs
 * clean kebab-case responsive variants into `public/images/` compatible with
 * `images: { unoptimized: true }` on shared cPanel / LiteSpeed hosting.
 *
 * Usage:
 *   node scripts/generate-responsive-images.mjs
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const RAW_ROOT = path.join(ROOT, "assets-raw");
const OUT_ROOT = path.join(ROOT, "public", "images");

const ASSETS = [
  // Home Core Capabilities (3)
  {
    src: "Aurora Home Services/01 OFFSET PRINTING.webp",
    out: "home/01-offset-printing",
    has1200: true,
  },
  {
    src: "Aurora Home Services/02 COMMERCIAL & BULK PRINT.webp",
    out: "home/02-commercial-bulk-print",
    has1200: false,
  },
  {
    src: "Aurora Home Services/03 FINE BINDING.webp",
    out: "home/03-fine-binding",
    has1200: false,
  },

  // Services (6)
  {
    src: "Aurora Services/01  PREMIUM CALENDARS.webp",
    out: "services/01-premium-calendars",
    has1200: false,
  },
  {
    src: "Aurora Services/02  GREETING CARDS.webp",
    out: "services/02-greeting-cards",
    has1200: false,
  },
  {
    src: "Aurora Services/03  FINE BOOKS.webp",
    out: "services/03-fine-books",
    has1200: false,
  },
  {
    src: "Aurora Services/04 POSTERS & POS DISPLAYS.webp",
    out: "services/04-posters-pos-displays",
    has1200: false,
  },
  {
    src: "Aurora Services/05 BUSINESS STATIONERY.webp",
    out: "services/05-business-stationery",
    has1200: false,
  },
  {
    src: "Aurora Services/06 INSTITUTIONAL & PERIODICALS.webp",
    out: "services/06-institutional-periodicals",
    has1200: true,
  },

  // Machinery (11)
  {
    src: "Aurora Machinery/01  PRE-PRESS Thermostar CTP.webp",
    out: "machinery/01-pre-press-thermostar-ctp",
    has1200: false,
  },
  {
    src: "Aurora Machinery/02  PRE-PRESS Technova Violet CTP.webp",
    out: "machinery/02-pre-press-technova-violet-ctp",
    has1200: false,
  },
  {
    src: "Aurora Machinery/03  OFFSET PRESS Komori Enthrone - 429.webp",
    out: "machinery/03-offset-press-komori-enthrone-429",
    has1200: false,
  },
  {
    src: "Aurora Machinery/04  OFFSET PRESS 4Hi Web Offset.webp",
    out: "machinery/04-offset-press-4hi-web-offset",
    has1200: false,
  },
  {
    src: "Aurora Machinery/05  OFFSET PRESS Sakurai SCol D-Demy.webp",
    out: "machinery/05-offset-press-sakurai-scol-d-demy",
    has1200: false,
  },
  {
    src: "Aurora Machinery/06  BINDERY 6 & 1 Clamp Perfect binder.webp",
    out: "machinery/06-bindery-6-1-clamp-perfect-binder",
    has1200: false,
  },
  {
    src: "Aurora Machinery/07  BINDERY 3 Knife Trimmer.webp",
    out: "machinery/07-bindery-3-knife-trimmer",
    has1200: false,
  },
  {
    src: "Aurora Machinery/08  BINDERY Auto Paper Folding.webp",
    out: "machinery/08-bindery-auto-paper-folding",
    has1200: false,
  },
  {
    src: "Aurora Machinery/09  BINDERY Hard case binder.webp",
    out: "machinery/09-bindery-hard-case-binder",
    has1200: false,
  },
  {
    src: "Aurora Machinery/10 OFFSET PRESS KOMORI Lithrone GL 437.webp",
    out: "machinery/10-offset-press-komori-lithrone-gl-437",
    has1200: true,
  },
  {
    src: "Aurora Machinery/11  DIGITAL PRESS Konica Minolta Digital Press.webp",
    out: "machinery/11-digital-press-konica-minolta",
    has1200: false,
  },
];

const STANDARD_VARIANTS = [
  { width: 480, height: 358, quality: 78 },
  { width: 960, height: 717, quality: 80 },
];

const HERO_VARIANT = { width: 1200, height: 896, quality: 80 };

async function run() {
  let generatedCount = 0;
  let totalRawBytes = 0;
  let total480Bytes = 0;
  let total960Bytes = 0;
  let total1200Bytes = 0;

  for (const asset of ASSETS) {
    const srcPath = path.join(RAW_ROOT, asset.src);
    const stat = await fs.stat(srcPath);
    totalRawBytes += stat.size;

    const outBasePath = path.join(OUT_ROOT, asset.out);
    await fs.mkdir(path.dirname(outBasePath), { recursive: true });

    const variants = asset.has1200
      ? [...STANDARD_VARIANTS, HERO_VARIANT]
      : STANDARD_VARIANTS;

    const summaryParts = [];
    for (const variant of variants) {
      const targetPath = `${outBasePath}-${variant.width}w.webp`;
      const info = await sharp(srcPath)
        .resize({
          width: variant.width,
          height: variant.height,
          fit: "fill",
          kernel: sharp.kernel.lanczos3,
          withoutEnlargement: true,
        })
        .webp({ quality: variant.quality, effort: 6 })
        .toFile(targetPath);

      generatedCount += 1;
      if (variant.width === 480) total480Bytes += info.size;
      if (variant.width === 960) total960Bytes += info.size;
      if (variant.width === 1200) total1200Bytes += info.size;

      summaryParts.push(
        `${variant.width}w=${info.width}x${info.height} (${(info.size / 1024).toFixed(1)} KB)`
      );
    }

    console.log(
      `[OK] ${asset.out} (raw ${(stat.size / 1024).toFixed(1)} KB) -> ${summaryParts.join(", ")}`
    );
  }

  console.log("\n--- Summary ---");
  console.log(`Source images processed : ${ASSETS.length}`);
  console.log(`Variants generated      : ${generatedCount}`);
  console.log(`Total raw (1400w)       : ${(totalRawBytes / 1024).toFixed(1)} KB`);
  console.log(`Total 480w (20 files)   : ${(total480Bytes / 1024).toFixed(1)} KB`);
  console.log(`Total 960w (20 files)   : ${(total960Bytes / 1024).toFixed(1)} KB`);
  console.log(`Total 1200w (3 files)   : ${(total1200Bytes / 1024).toFixed(1)} KB`);
  console.log(
    `Total public/images/    : ${((total480Bytes + total960Bytes + total1200Bytes) / 1024).toFixed(1)} KB`
  );
}

run().catch((err) => {
  console.error("[generate-responsive-images] Failed:", err);
  process.exit(1);
});
