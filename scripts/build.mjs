import { build } from "vite";
import sharp from "sharp";
import { readFile, writeFile, mkdir, rm, readdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";
import { origin, validateProductionConfig, validateProductionArtifacts } from "./production-checks.mjs";
import { cards } from "./social-copy.mjs";
import { selectionAsset } from "./selection.mjs";

// Keep local/branch previews unindexed while supporting the existing Workers Builds command.
const siteEnvironment = process.env.SITE_ENV ?? (
  process.env.WORKERS_CI === "1" && process.env.WORKERS_CI_BRANCH === "main"
    ? "production"
    : "preview"
);
const production = siteEnvironment === "production";
const serverDir = ".prerender";
// Tiny, same-aspect backgrounds are visible as soon as the first HTML paints,
// including without JS. Keep the kit's transparent gaps clear under the full image.
async function slidePreview(id, file) {
  const preview = sharp("dist/images/" + file).resize(64);
  if ((await preview.metadata()).hasAlpha) {
    preview.linear([1, 1, 1, 10], [0, 0, 0, -9 * 255]);
  }
  const data = (await preview.webp({ quality: 35 }).toBuffer()).toString("base64");
  return `.slide-${id} img{background:url(data:image/webp;base64,${data}) center/100% 100% no-repeat}`;
}
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
if (!["preview", "production"].includes(siteEnvironment)) throw new Error(`Unknown SITE_ENV: ${siteEnvironment}`);
try {
  await build();
  await build({
    build: {
      ssr: "src/entry-server.tsx",
      outDir: serverDir,
      copyPublicDir: false,
    },
  });
  const { pages, site, services, softwareApplications, render, locales, localizedHref, translate, slides, enquiryTopics } = await import(
    pathToFileURL(resolve(serverDir, "entry-server.js"))
  );
  if (production) validateProductionConfig(site);
  // A deferred module can postpone native fragment scrolling until the entire
  // bundle arrives. Load asynchronously after the root so the browser can
  // follow #hardware-enquiries immediately even on a cold connection.
  const built = await readFile("dist/index.html", "utf8");
  const entry = built.match(/<script type="module"[^>]* src="([^"]+)"[^>]*><\/script>/);
  if (!entry) throw new Error("Missing browser entry module");
  const template = built
    .replace(entry[0], `<link rel="modulepreload" crossorigin href="${entry[1]}">`)
    .replace("</body>", entry[0].replace("<script ", "<script async ") + "\n  </body>");
  const slidePreviews = await Promise.all([
    slidePreview("controller", "controller-angle.webp"),
    slidePreview("hardware", "hardware-kit.webp"),
  ]);
  // Machine-readable company facts. The store uses the same organisation id.
  const organization = {
    "@type": "Organization", "@id": `${origin}/#organization`, name: "Fuyera", legalName: "Fuyera Intelligence Limited",
    alternateName: ["Fuyera Intelligence", "孚烨纳智能科技有限公司"], url: `${origin}/`, email: site.email, logo: { "@type": "ImageObject", url: `${origin}/images/fuyera-logo.png`, width: 512, height: 512 },
    sameAs: site.companyProfiles, founder: { "@type": "Person", name: "Fu Ye", sameAs: [site.founderLinkedIn] },
  };
  const companyDescription = "Fuyera Intelligence Limited is registered in Hong Kong and develops controllers, firmware, cloud software and mobile interfaces for connected equipment.";
  const structuredData = (basePath, sourcePage, url, page, locale) => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        ...organization, description: translate(companyDescription, locale),
        contactPoint: [
          ["Engineering enquiries", site.email, "/contact"],
          ["Hardware availability and sourcing", site.salesEmail, "/contact#hardware-enquiries"],
          ["Product support", site.email, "/support"],
        ].map(([label, email, route]) => ({
          "@type": "ContactPoint", contactType: translate(label, locale),
          email, url: origin + localizedHref(route, locale),
        })),
      },
      { "@type": "WebSite", "@id": `${origin}/#website`, name: "Fuyera", url: `${origin}/`, inLanguage: locales, publisher: { "@id": organization["@id"] } },
      {
        "@type": sourcePage === pages["/contact"] ? "ContactPage" : sourcePage === pages["/company"] ? "AboutPage" : "WebPage",
        "@id": `${url}#webpage`, url, name: page.title, description: page.description,
        ...(sourcePage === pages["/contact"] || sourcePage === pages["/company"]
          ? { mainEntity: { "@id": organization["@id"] } } : {}),
        inLanguage: locale, isPartOf: { "@id": `${origin}/#website` }, about: { "@id": organization["@id"] },
        ...(sourcePage.breadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
        ...(basePath === "/solutions/connected-equipment" || basePath === "/services/firmware-development" ? {
          mainEntity: {
            "@type": "Service", "@id": basePath === "/services/firmware-development" ? `${origin}/services#firmware` : `${origin}${basePath}#service`, url,
            name: translate(sourcePage.breadcrumb, locale), description: page.description,
            provider: { "@id": organization["@id"] },
          },
        } : {}),
        ...(basePath === "/solutions/fleet-monitoring" ? {
          mainEntity: {
            "@type": "SoftwareSourceCode", "@id": `${origin}${basePath}#source`,
            name: "Fleet Platform", description: page.description,
            codeRepository: "https://github.com/Fuyera/fleet-platform",
            license: "https://www.apache.org/licenses/LICENSE-2.0",
            url: "https://fleet.fuyera.com/", image: `${origin}/media/fleet-platform-poster.webp`,
            mainEntityOfPage: { "@id": `${url}#webpage` },
          },
        } : {}),
        ...(softwareApplications[basePath] ? {
          mainEntity: {
            "@type": "SoftwareApplication", "@id": `${origin}${basePath}#software`,
            ...softwareApplications[basePath], url, description: page.description,
            applicationCategory: "ProductivityApplication",
            publisher: { "@id": organization["@id"] }, author: { "@id": organization["@id"] },
            mainEntityOfPage: { "@id": `${url}#webpage` },
          },
        } : {}),
        // Use the same service records and fragment IDs as the visible service details.
        ...(sourcePage === pages["/services"] ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: services.map(({ id, name, short }, index) => ({
              "@type": "ListItem", position: index + 1,
              item: {
                "@type": "Service", "@id": `${origin}/services#${id}`, url: `${url}#${id}`, provider: { "@id": organization["@id"] },
                name: translate(name, locale), description: translate(short, locale),
              },
            })),
          },
        } : {}),
      },
      ...(sourcePage.breadcrumb ? [{
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
          { "@type": "ListItem", position: 1,
            name: translate(basePath.startsWith("/services/") ? "Custom engineering" : "Solutions", locale),
            item: origin + localizedHref(basePath.slice(0, basePath.lastIndexOf("/")), locale) },
          { "@type": "ListItem", position: 2, name: translate(sourcePage.breadcrumb, locale), item: url },
        ],
      }] : []),
    ],
  });
  const ogLocales = { en: "en_GB", "zh-Hant": "zh_HK", "zh-Hans": "zh_CN" };
  const renderedPages = [];
  const selections = [];
  for (const locale of locales) for (const [basePath, sourcePage] of Object.entries(pages)) {
    const path = localizedHref(basePath, locale);
    const page = { title: translate(sourcePage.title, locale), description: translate(sourcePage.description, locale) };
    const notFound = basePath === "/404";
    const url = origin + (path === "/" ? "/" : path);
    const socialImage = `/images/social/${sourcePage.socialImage}-${locale.toLowerCase()}.png`;
    const imageDescription = cards[sourcePage.socialImage][locale.toLowerCase()].join(" — ").replaceAll("\n", " ");
    // Social images are authored and checked in. CI does not need Chinese fonts.
    const { width, height } = await sharp(`dist${socialImage}`).metadata();
    const head = [
      ...(basePath === "/" ? [`<style>${slidePreviews.join("")}</style>`] : []),
      `<meta name="description" content="${escape(page.description)}">`,
      `<meta name="robots" content="${production && !notFound ? "index,follow" : "noindex,nofollow"}">`,
      ...(!notFound ? [`<link rel="canonical" href="${url}">`] : []),
      ...(!notFound ? [...locales.map((language) => `<link rel="alternate" hreflang="${language}" href="${origin}${localizedHref(basePath, language)}">`), `<link rel="alternate" hreflang="x-default" href="${origin}${basePath}">`] : []),
      `<meta property="og:locale" content="${ogLocales[locale]}">`,
      ...locales.filter((lang) => lang !== locale).map((lang) => `<meta property="og:locale:alternate" content="${ogLocales[lang]}">`),
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="Fuyera Intelligence">`,
      `<meta property="og:title" content="${escape(page.title)}">`,
      `<meta property="og:description" content="${escape(page.description)}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:image" content="${origin}${socialImage}">`,
      `<meta property="og:image:width" content="${width}">`,
      `<meta property="og:image:height" content="${height}">`,
      `<meta property="og:image:type" content="image/png">`,
      `<meta property="og:image:alt" content="${escape(imageDescription)}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${escape(page.title)}">`,
      `<meta name="twitter:description" content="${escape(page.description)}">`,
      `<meta name="twitter:image" content="${origin}${socialImage}">`,
      `<meta name="twitter:image:alt" content="${escape(imageDescription)}">`,
      ...(!notFound ? [`<script type="application/ld+json">${JSON.stringify(structuredData(basePath, sourcePage, url, page, locale)).replace(/</g, "\\u003c")}</script>`] : []),
    ].join("\n    ");
    const shell = template
      .replace('<html lang="en">', `<html lang="${locale}">`)
      .replace(
        "<title>Fuyera Intelligence</title>",
        `<title>${escape(page.title)}</title>`,
      )
      .replace("<!--page-head-->", head);
    const html = shell.replace("<!--app-html-->", () => render(path));
    const file =
      path === "/"
        ? "dist/index.html"
        : `dist${path}.html`;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    renderedPages.push({ path, html, notFound });

    // These are views of the same page. Keep its canonical, alternate URLs and
    // search metadata, and publish only the base page in the sitemap.
    if (basePath !== "/" && basePath !== "/contact") continue;
    const key = basePath === "/" ? "example" : "topic";
    for (const { id } of basePath === "/" ? slides : enquiryTopics) {
      if (!id) continue;
      const selection = path + "?" + key + "=" + id;
      const asset = selectionAsset(new URL(selection, origin));
      if (!asset) throw new Error("Invalid share route: " + selection);
      const variant = shell
        .replace('id="root"', 'id="root" data-selection="' + escape(selection) + '"')
        .replace("<!--app-html-->", () => render(path, selection));
      const filename = "dist" + asset + ".html";
      await mkdir(dirname(filename), { recursive: true });
      await writeFile(filename, variant);
      selections.push([selection, variant]);
    }
  }
  const urls = locales.flatMap((locale) => Object.keys(pages).filter((p) => p !== "/404").map((p) => localizedHref(p, locale)));
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((p) => `<url><loc>${origin}${p}</loc></url>`).join("")}</urlset>\n`,
  );
  await writeFile(
    "dist/robots.txt",
    production
      ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
      : "User-agent: *\nDisallow: /\n",
  );
  await writeFile(
    "dist/_headers",
    `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n${production ? "" : "  X-Robots-Tag: noindex, nofollow\n"}  Content-Security-Policy: frame-ancestors 'none'\n` +
      [["assets", "31536000, immutable"], ["fonts", "31536000, immutable"], ["images", "86400"], ["media", "86400"]]
        .map(([dir, age]) => `/${dir}/*\n  ! Cache-Control\n  Cache-Control: public, max-age=${age}\n`).join(""),
  );
  if (production) {
    const assetNames = (await readdir("dist/assets")).filter((name) => /\.(?:js|css)$/.test(name));
    const [sitemap, robots, headers, assets] = await Promise.all([
      readFile("dist/sitemap.xml", "utf8"), readFile("dist/robots.txt", "utf8"), readFile("dist/_headers", "utf8"),
      Promise.all(assetNames.map(async (name) => [name, await readFile(`dist/assets/${name}`, "utf8")])),
    ]);
    validateProductionArtifacts({ pages: renderedPages, sitemap, robots, headers, assets: [...assets, ...selections] });
  }
  console.log(
    `Generated ${renderedPages.length} static pages and ${selections.length} share views (${production ? "production" : "preview; noindex"}).`,
  );
} finally {
  await rm(serverDir, { recursive: true, force: true });
}
