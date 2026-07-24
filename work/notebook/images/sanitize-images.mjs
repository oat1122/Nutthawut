import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const rawDir = path.resolve("work/notebook/images/raw");
const sanitizedDir = path.resolve("work/notebook/images/sanitized");
const redactionColor = "#4b5563";

const jobs = [
  {
    file: "Screenshot 2026-07-24 174350.png",
    rectangles: [
      [1758, 8, 130, 50],
      [425, 190, 27, 29],
      [539, 190, 45, 29],
      [676, 190, 46, 29],
      [389, 270, 39, 37],
      [596, 270, 39, 37],
      [816, 270, 39, 37],
      [1030, 270, 39, 37],
      [1233, 260, 48, 45],
      [1449, 270, 39, 37],
      [333, 426, 18, 24],
    ],
  },
  {
    file: "Screenshot 2026-07-24 174357.png",
    rectangles: [
      [1738, 5, 134, 51],
      [415, 183, 29, 31],
      [523, 183, 50, 31],
      [676, 183, 49, 31],
      [376, 268, 81, 43],
      [585, 268, 39, 43],
      [806, 268, 63, 43],
      [1008, 268, 54, 43],
      [1224, 256, 54, 43],
      [1399, 264, 75, 49],
      [330, 472, 62, 26],
      [327, 565, 307, 62],
      [640, 572, 108, 45],
      [327, 640, 307, 100],
      [640, 675, 108, 49],
      [327, 762, 307, 99],
      [640, 804, 111, 49],
    ],
  },
  {
    file: "Screenshot 2026-07-24 174404.png",
    rectangles: [
      [12, 18, 60, 62],
      [75, 17, 298, 48],
      [145, 215, 150, 42],
      [145, 427, 133, 42],
      [38, 505, 285, 151],
    ],
  },
  {
    file: "Screenshot 2026-07-24 174412.png",
    rectangles: [
      [1744, 5, 134, 51],
      [414, 181, 31, 32],
      [522, 181, 51, 32],
      [678, 181, 49, 32],
      [382, 257, 75, 46],
      [640, 257, 39, 46],
      [860, 253, 72, 54],
      [1137, 257, 39, 46],
      [1399, 257, 39, 46],
      [335, 400, 53, 27],
      [355, 494, 289, 63],
      [641, 495, 112, 51],
      [1135, 495, 86, 51],
      [355, 569, 289, 72],
      [641, 570, 112, 55],
      [1135, 570, 86, 55],
      [355, 647, 289, 70],
      [641, 648, 112, 55],
      [1135, 648, 86, 55],
      [355, 729, 289, 84],
      [641, 730, 112, 58],
      [1135, 730, 86, 58],
      [355, 816, 289, 78],
      [641, 817, 112, 58],
      [1135, 817, 86, 58],
    ],
  },
];

function overlaySvg(width, height, rectangles) {
  const blocks = rectangles
    .map(
      ([x, y, w, h]) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${redactionColor}"/>`,
    )
    .join("");

  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${blocks}</svg>`,
  );
}

fs.mkdirSync(sanitizedDir, { recursive: true });

for (const job of jobs) {
  const source = path.join(rawDir, job.file);
  const destination = path.join(sanitizedDir, job.file);
  const image = sharp(source);
  const metadata = await image.metadata();

  await image
    .composite([
      {
        input: overlaySvg(metadata.width, metadata.height, job.rectangles),
        top: 0,
        left: 0,
      },
    ])
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(destination);

  const sourceRaw = await sharp(source)
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer();
  const sanitizedRaw = await sharp(destination)
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer();

  let changedOutsideRedactions = 0;
  for (let pixel = 0; pixel < metadata.width * metadata.height; pixel += 1) {
    const offset = pixel * 3;
    const changed =
      sourceRaw[offset] !== sanitizedRaw[offset] ||
      sourceRaw[offset + 1] !== sanitizedRaw[offset + 1] ||
      sourceRaw[offset + 2] !== sanitizedRaw[offset + 2];

    if (!changed) continue;

    const x = pixel % metadata.width;
    const y = Math.floor(pixel / metadata.width);
    const insideRedaction = job.rectangles.some(
      ([left, top, width, height]) =>
        x >= left && x < left + width && y >= top && y < top + height,
    );

    if (!insideRedaction) changedOutsideRedactions += 1;
  }

  if (changedOutsideRedactions !== 0) {
    throw new Error(
      `${job.file}: ${changedOutsideRedactions} pixels changed outside redaction bounds`,
    );
  }

  for (const [left, top, width, height] of job.rectangles) {
    const x = Math.floor(left + width / 2);
    const y = Math.floor(top + height / 2);
    const offset = (y * metadata.width + x) * 3;
    const centerPixel = sanitizedRaw.subarray(offset, offset + 3);

    if (
      centerPixel[0] !== 75 ||
      centerPixel[1] !== 85 ||
      centerPixel[2] !== 99
    ) {
      throw new Error(`${job.file}: redaction at ${left},${top} is not opaque`);
    }
  }

  console.log(
    `${job.file}: ${metadata.width}x${metadata.height}, pixel validation passed`,
  );
}
