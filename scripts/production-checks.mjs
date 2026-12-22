export const origin = "https://fuyera.com";

export function validateProductionConfig(site) {
  if (site.origin !== origin || site.store !== "https://store.fuyera.com") {
    throw new Error("Production requires https://fuyera.com and https://store.fuyera.com; remove preview URL overrides.");
  }
}

// Check emitted HTML and bundles, not just environment variables: Vite can also
// load configuration from .env files, and a preview URL can be hard-coded.
export function validateProductionArtifacts({ pages, sitemap, robots, headers, assets = [] }) {
  if (!pages.length) throw new Error("Production output has no pages.");
  const expectedUrls = [];
  for (const { path, html, notFound } of pages) {
    const directives = [...html.matchAll(/<meta\s+name="(?:robots|googlebot)"\s+content="([^"]+)"/gi)].map((m) => m[1]);
    if (notFound) {
      if (!directives.some((value) => /\bnoindex\b/i.test(value))) throw new Error(`404 must remain noindex: ${path}`);
      continue;
    }
    if (!directives.some((value) => value === "index,follow") || directives.some((value) => /\b(?:noindex|none)\b/i.test(value))) {
      throw new Error(`Production page is not indexable: ${path}`);
    }
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
    if (canonical !== origin + path) throw new Error(`Incorrect production canonical: ${path}`);
    expectedUrls.push(canonical);
  }
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (new Set(sitemapUrls).size !== sitemapUrls.length || JSON.stringify(sitemapUrls.sort()) !== JSON.stringify(expectedUrls.sort())) {
    throw new Error("Production sitemap must contain every indexable canonical exactly once.");
  }
  if (!/^Allow: \/\s*$/m.test(robots) || /^Disallow:\s*\/\s*$/m.test(robots) || !robots.includes(`Sitemap: ${origin}/sitemap.xml`)) {
    throw new Error("Production robots.txt must allow crawling and reference the production sitemap.");
  }
  if (/X-Robots-Tag:[^\n]*(?:noindex|none)/i.test(headers)) throw new Error("Production headers must not block indexing.");

  const artifacts = [...pages.map(({ path, html }) => [path, html]), ["sitemap.xml", sitemap], ["robots.txt", robots], ["_headers", headers], ...assets];
  for (const [file, text] of artifacts) for (const match of text.matchAll(/(?:https?:)?\/\/[^\s"'<>`\\)]+/gi)) {
    let url;
    try { url = new URL(match[0], origin); } catch { continue; }
    const host = url.hostname.toLowerCase().replace(/\.$/, "");
    const local = host === "localhost" || /\.(?:localhost|local|internal|test|invalid|example)$/.test(host) ||
      /^(?:127\.|10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(host) ||
      host === "0.0.0.0" || /^\[(?:::|::1|f[cd][0-9a-f]*:|fe[89ab][0-9a-f]*:)/.test(host);
    const preview = /\.(?:pages\.dev|workers\.dev|vercel\.app|netlify\.app)$/.test(host) || /(?:^|[.-])(?:preview|staging|dev|test)[.-]/.test(host);
    if (local || preview || (/(?:^|\.)fuyera\.com$/.test(host) && url.protocol !== "https:")) {
      throw new Error(`Non-production URL in ${file}: ${match[0]}`);
    }
  }
}
