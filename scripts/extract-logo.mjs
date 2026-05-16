import sharp from "sharp";
import { resolve } from "path";

const INPUT  = resolve("D:/VIPERTIK/Web Development Projets/SunnyPav/assets/logo/logo.jpg");
const OUTPUT = resolve("D:/VIPERTIK/Web Development Projets/SunnyPav/sunny/public/logo.png");

async function removeWhiteBackground(inputPath, outputPath) {
  const image = sharp(inputPath).ensureAlpha();

  const { data, info } = await image
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const pixels = Buffer.from(data);

  for (let i = 0; i < pixels.length; i += channels) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    // Soft threshold — catches anti-aliased edges too
    const whiteness = Math.min(r, g, b);
    const colorfulness = Math.max(r, g, b) - Math.min(r, g, b);

    if (r > 230 && g > 230 && b > 230 && colorfulness < 20) {
      // Fully transparent for near-pure white
      pixels[i + 3] = 0;
    } else if (r > 200 && g > 200 && b > 200 && colorfulness < 30) {
      // Semi-transparent for soft edge anti-aliasing
      const alpha = Math.round(((255 - whiteness) / 55) * 255);
      pixels[i + 3] = Math.min(alpha, 255);
    }
  }

  await sharp(pixels, {
    raw: { width, height, channels },
  })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  console.log(`✓ Logo saved → ${outputPath}`);
  console.log(`  Size: ${width}×${height}px`);
}

removeWhiteBackground(INPUT, OUTPUT).catch(console.error);
