import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputPath = path.join(process.cwd(), "public", "logo.png");
const outputPath = path.join(process.cwd(), "public", "logo-only.png");

const input = await fs.readFile(inputPath);

// RGB'ye göre yalnızca kırmızı pikselleri koru, diğerlerini alpha=0 yap.
// (Anti-alias kenarları az da olsa etkilenebilir; amaç checker/piksellik arka planını temizlemek.)
const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// raw() çıktısı RGBA şeklinde gelir: [r,g,b,a, r,g,b,a, ...]
for (let i = 0; i < data.length; i += info.channels) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const a = data[i + 3];

  // Daha sıkı kırmızı filtresi:
  // - kırmızının belirgin şekilde baskın olması
  // - arka plan/gri piksellerin (r≈g≈b) elenmesi
  const maxGB = Math.max(g, b);
  const isRed = r > 120 && r - maxGB > 60;

  if (!isRed || a === 0) {
    data[i + 3] = 0; // transparent
  } else {
    // Kırmızı için alpha'yı koru
    data[i + 3] = a;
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

