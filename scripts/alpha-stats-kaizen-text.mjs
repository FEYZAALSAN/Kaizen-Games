import sharp from "sharp";

async function stats(p) {
  const img = sharp(p).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const channels = info.channels;
  const totalPixels = data.length / channels;
  let alphaZero = 0;
  let alphaNonZero = 0;
  for (let i = 0; i < data.length; i += channels) {
    const a = data[i + 3];
    if (a === 0) alphaZero++;
    else alphaNonZero++;
  }

  console.log(p);
  console.log({ totalPixels, alphaZero, alphaNonZero, alphaZeroPct: (alphaZero / totalPixels) * 100 });
}

await stats("public/kaizen-text-only.png");

