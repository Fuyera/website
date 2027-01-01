// Regenerate checked-in PNGs when social copy changes. This is an authoring task,
// outside the production build. Pass a licensed Chinese font file via --cjk-font.
// Example on macOS: node scripts/social-cards.mjs --cjk-font '/System/Library/Fonts/Hiragino Sans GB.ttc'
import sharp from "sharp";
import { cards, projectHeaders } from "./social-copy.mjs";
import { mkdir, readFile, copyFile } from "node:fs/promises";
import { resolve } from "node:path";

// Project covers keep the original kit artwork, type and positions. Provide a
// copy of 06-Digital/SVG/Project-Header-1600x900.svg outside this public repo.
const headerArg = process.argv.indexOf("--project-header");
if (headerArg !== -1) {
  const master = await readFile(process.argv[headerArg + 1], "utf8");
  const fields = ["PROJECT BRIEF", "Connected equipment", "and edge AI"];
  if (!fields.every(field => master.includes(">" + field + "</text>"))) throw new Error("Unexpected project header");
  for (const key of projectHeaders) {
    for (const [language, [title, label]] of Object.entries(cards[key])) {
      const values = [label, ...title.split("\n")];
      if (values.length !== fields.length) throw new Error("Expected two title lines");
      const svg = fields.reduce((source, field, i) => source.replace(">" + field + "</text>",
        () => ">" + values[i].replaceAll("&", "&amp;").replaceAll("<", "&lt;") + "</text>"), master);
      await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`public/images/social/${key}-${language}.png`);
    }
  }
  process.exit(0);
}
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
const brand = await sharp(await readFile("public/images/fuyera-reverse.svg"), { density: 144 }).resize({ height: 58 }).png().toBuffer();
const website = await textLayer("fuyera.com", 25, "en", muted);
for (const [name, translations] of Object.entries(cards)) {
  if (projectHeaders.includes(name)) continue;
  for (const [locale, [headline, subhead]] of Object.entries(translations)) {
    const title = await textLayer(headline, locale === "en" ? 68 : 70, locale, paper, true);
    const subtitle = await textLayer(subhead, 27, locale, muted);
    const box = await sharp(title).metadata();
    const detail = await sharp(subtitle).metadata();
    if (box.height > 202 || detail.height > 90) throw new Error(`Social copy exceeds the layout for ${name}/${locale}.`);
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: ink } })
      .composite([
        { input: brand, left: 80, top: 58 },
        { input: title, left: 80, top: 215 },
        { input: subtitle, left: 80, top: 437 },
        { input: website, left: 80, top: 552 },
      ])
      .png({ compressionLevel: 9 }).toFile(`${output}/${name}-${locale}.png`);
  }
}
// Preserve the existing URL for previously shared links and external references.
await copyFile(`${output}/home-en.png`, "public/images/social-card.png");
console.log(`Generated ${(Object.keys(cards).length - projectHeaders.length) * 3} social cards and a 512 px logo. Project covers use --project-header.`);
