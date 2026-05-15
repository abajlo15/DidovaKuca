import sharp from "sharp";
import { join } from "node:path";

const logo = join(process.cwd(), "public", "logo.png");
const bg = { r: 245, g: 240, b: 232, alpha: 1 };

const sizes = [
  { out: join(process.cwd(), "app", "icon.png"), size: 32 },
  { out: join(process.cwd(), "app", "apple-icon.png"), size: 180 },
];

for (const { out, size } of sizes) {
  await sharp(logo)
    .resize(size, size, { fit: "contain", background: bg })
    .png()
    .toFile(out);
}

console.log("Favicons generated.");
