import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const svg = await readFile(fileURLToPath(new URL('../public/icon.svg', import.meta.url)));

for (const size of [180, 192, 512]) {
  const output = fileURLToPath(new URL(`../public/icon-${size}.png`, import.meta.url));
  await sharp(svg, { density: 300 }).resize(size, size).png().toFile(output);
  console.log(`icon-${size}.png générée`);
}
