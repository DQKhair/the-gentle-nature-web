/**
 * Writes a light share image next to the main photo of every product, for Open Graph and Twitter cards.
 * The main photo is a large PNG (2-3 MB), which Zalo and Messenger load slowly. The share image is a
 * 1200x630 JPEG with the whole photo centered on its own background color, so no text is cropped.
 * Run with: npm run images:share
 */
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import catalog from "../src/data/products.json" with { type: "json" };
import {
  getShareImagePath,
  SHARE_IMAGE_HEIGHT,
  SHARE_IMAGE_WIDTH,
} from "../src/features/shop/shareImage.ts";

const PUBLIC_DIR = new URL("../public/", import.meta.url);
const JPEG_QUALITY = 82;

const toFilePath = (publicPath: string) =>
  fileURLToPath(new URL(publicPath.slice(1), PUBLIC_DIR));

/** The color of the top-left pixel, so the empty sides blend into the photo. */
async function readBackground(filePath: string) {
  const { data } = await sharp(filePath)
    .extract({ left: 0, top: 0, width: 1, height: 1 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { r: data[0], g: data[1], b: data[2] };
}

for (const product of catalog.products) {
  const [primary] = product.images;
  const sourcePath = toFilePath(primary.src);
  const output = await sharp(sourcePath)
    .resize(SHARE_IMAGE_WIDTH, SHARE_IMAGE_HEIGHT, {
      fit: "contain",
      background: await readBackground(sourcePath),
    })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toBuffer();
  await writeFile(toFilePath(getShareImagePath(primary.src)), output);
  console.log(`${product.slug}: ${Math.round(output.length / 1024)} KB`);
}
