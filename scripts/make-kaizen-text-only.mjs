import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputPath = path.join(process.cwd(), "public", "kaizen-text.png");
const outputPath = path.join(
  process.cwd(),
  "public",
  "kaizen-text-only.png",
);

const input = await fs.readFile(inputPath);

// Kırmızıya benzer pikselleri koru, geri kalanları alpha=0 yap.
const img = sharp(input).ensureAlpha();
const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

const channels = info.channels; // expected 4
for (let i = 0; i < data.length; i += channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];

  const maxGB = Math.max(g, b);
  // Daha sıkı: sadece belirgin kırmızıyı koru.
  const isRed = r > 130 && r - maxGB > 60 && g < 140 && b < 140;

  if (!isRed) {
    data[i + 3] = 0; // transparent
  }
}

await sharp(data, {
  raw: {
    width: info.width,
    height: info.height,
    channels: info.channels,
  },
})
  .png()
  .toFile(outputPath);

console.log("Created:", outputPath);

