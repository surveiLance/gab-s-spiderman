// Rasterize the site's existing SVG silhouette masks to standalone RGBA files.
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";
import { suitFrames } from "../app/suit-frames.ts";
import { frames } from "../app/frames.ts";
import { heroes } from "../app/data.ts";
const names = ["raimi", "amazing", "mcu", "insomniac", "miles"];
for (const [i, hero] of heroes.entries()) {
  const name = names[i];
  const out = "public/cutouts/" + name;
  await mkdir(out, { recursive: true });
  for (const j of hero.suits.keys()) {
    const num = String(j + 1).padStart(2, "0");
    const folder = "public/suits/" + name;
    const file = (await readdir(folder)).find((f) => f.startsWith(num + "."));
    const src = file
      ? folder + "/" + file
      : "public/characters/" + name + (name === "amazing" ? "/portrait.jpeg" : "/portrait.png");
    const frame = file ? suitFrames[i + "-" + j] : frames[i];
    const { width, height } = frame;
    const outline = file ? frame.outline : frame.path;
    const { width: w, height: h, hasAlpha } = await sharp(src).metadata();
    if (w !== width || h !== height || (!outline && !hasAlpha))
      throw Error("Check source frame: " + src);
    const source = sharp(src).ensureAlpha();
    if (outline) {
      const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" width="' +
        width +
        '" height="' +
        height +
        '"><path fill-rule="evenodd" d="' +
        outline +
        '"/></svg>';
      source.composite([{ input: Buffer.from(svg), blend: "dest-in" }]);
    }
    const pixels = await source.png().toBuffer();
    const dest = out + "/" + num + ".png";
    await sharp(pixels)
      .trim({ threshold: 1 })
      .png({ compressionLevel: 9 })
      .toFile(dest);
    const alpha = (await sharp(dest).stats()).channels[3];
    if (!alpha || alpha.min !== 0 || alpha.max !== 255)
      throw Error("Invalid alpha: " + dest);
    console.log(dest, hero.suits[j][0]);
  }
}
