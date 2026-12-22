// Regenerate checked-in PNGs when social copy changes. This is an authoring task,
// outside the production build. Pass a licensed Chinese font file via --cjk-font.
// Example on macOS: node scripts/social-cards.mjs --cjk-font '/System/Library/Fonts/Hiragino Sans GB.ttc'
import sharp from "sharp";
import { cards } from "./social-copy.mjs";
import { mkdir, readFile, copyFile } from "node:fs/promises";
import { resolve } from "node:path";

const fontArgument = process.argv.indexOf("--cjk-font");
const cjkFont = fontArgument === -1 ? undefined : process.argv[fontArgument + 1];
if (!cjkFont) throw new Error("Pass --cjk-font followed by a licensed Chinese font file.");
await readFile(cjkFont);
const output = resolve("public/images/social");
await mkdir(output, { recursive: true });
const latin = resolve("public/fonts/manrope-700.ttf");
const bodyFont = resolve("public/fonts/source-sans-3-400.ttf");
const ink = "#0d1117", paper = "#f5f6f3", muted = "#b8c2d0";
const escape = (text) => text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);

async function textLayer(value, size, locale, color = paper, bold = false) {
  const chinese = locale !== "en" && /[\u3400-\u9fff]/.test(value);
  return sharp({ text: {
    text: `<span foreground="${color}">${escape(value)}</span>`,
    font: `${chinese ? "Hiragino Sans GB" : bold ? "Manrope Bold" : "Source Sans 3"} ${size}`,
    fontfile: chinese ? cjkFont : bold ? latin : bodyFont,
    width: 1040, wrap: "word-char", spacing: 9, rgba: true,
  } }).png().toBuffer();
}
const logo = Buffer.from(await readFile("public/favicon.svg", "utf8"));
await sharp(logo).resize(512, 512).png().toFile("public/images/fuyera-logo.png");
const mark = await sharp(logo).resize(62, 62).png().toBuffer();
const brand = await textLayer("Fuyera", 38, "en", paper, true);
const website = await textLayer("fuyera.com", 25, "en", muted);
for (const [name, translations] of Object.entries(cards)) {
  for (const [locale, [headline, subhead]] of Object.entries(translations)) {
    const title = await textLayer(headline, locale === "en" ? 68 : 70, locale, paper, true);
    const subtitle = await textLayer(subhead, 27, locale, muted);
    const box = await sharp(title).metadata();
    const detail = await sharp(subtitle).metadata();
    if (box.height > 202 || detail.height > 90) throw new Error(`Social copy exceeds the layout for ${name}/${locale}.`);
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: ink } })
      .composite([
        { input: mark, left: 68, top: 52 },
        { input: brand, left: 143, top: 64 },
        { input: title, left: 80, top: 215 },
        { input: subtitle, left: 80, top: 437 },
        { input: website, left: 80, top: 552 },
      ])
      .png({ compressionLevel: 9 }).toFile(`${output}/${name}-${locale}.png`);
  }
}
// Preserve the existing URL for previously shared links and external references.
await copyFile(`${output}/home-en.png`, "public/images/social-card.png");
console.log(`Generated ${Object.keys(cards).length * 3} social cards and a 512 px logo.`);
