import { test, after } from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { once } from "node:events";
import sharp from "sharp";
import { cards, projectHeaders } from "../scripts/social-copy.mjs";
import { validateProductionConfig, validateProductionArtifacts } from "../scripts/production-checks.mjs";
const paths = [
  "/",
  "/solutions",
  "/solutions/connected-equipment",
  "/solutions/fleet-monitoring",
  "/solutions/vehicle-disinfection",
  "/products",
  "/products/anchor",
  "/products/ambulance-ai",
  "/products/intelligent-operator",
  "/products/laofu-canvas",
  "/services",
  "/services/firmware-development",
  "/technology",
  "/company",
  "/contact",
  "/support",
  "/legal/privacy",
  "/legal/terms",
];
const fileFor = (path) =>
  path === "/" ? "dist/index.html" : `dist${path}.html`;
const decode = (text) => text.replaceAll("&amp;", "&");
process.env.PORT = "0";
const { server } = await import("../scripts/preview.mjs");
if (!server.listening) await once(server, "listening");
const base = `http://127.0.0.1:${server.address().port}`;
after(() => new Promise((resolve) => server.close(resolve)));

test("encoded separators cannot create an external redirect and duplicate route separators are canonicalised", async () => {
  for (const path of ["/%2fexample.org/", "/%5cexample.org/", "/%00bad"]) {
    const response = await fetch(base + path, { redirect: "manual" });
    assert.equal(response.status, 400, path);
    assert.equal(response.headers.get("location"), null, path);
  }
  for (const [path, expected] of [["/products//anchor", "/products/anchor"], ["/%70roducts/anchor", "/products/anchor"]]) {
    const response = await fetch(base + path + "?from=normalisation", { redirect: "manual" });
    assert.equal(response.status, 308, path);
    assert.equal(response.headers.get("location"), expected + "?from=normalisation");
  }
});

test("every route has real HTML, unique metadata, one heading and a canonical", async () => {
  const titles = new Set();
  for (const path of paths) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
    assert.ok(html.includes("<main"), path);
    assert.ok(html.includes('<meta name="description"'), path);
    assert.ok(html.includes(`href="https://fuyera.com${path}"`), path);
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(!titles.has(title), title);
    titles.add(title);
    assert.doesNotMatch(
      html,
      /FuyeClaw|FearCore|FuyePal|OpenClaw|Hong Kong-based|Dexu|Horiz|Reswe|德旭|润维|汇智|会智|<!--app-html-->/i,
    );
  }
});
test("structured data matches the organisation, language and visible solution trail", async () => {
  const logo = await sharp("dist/images/fuyera-logo.png").metadata();
  assert.deepEqual([logo.width, logo.height], [512, 512]);
  for (const path of paths) for (const prefix of ["", "/zh-hant", "/zh-hans"]) {
    const html = await readFile(fileFor(prefix + (prefix && path === "/" ? "" : path)), "utf8");
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
    assert.equal(graph[0].legalName, "Fuyera Intelligence Limited");
    const [org, website, page, breadcrumb] = graph;
    assert.equal(org["@id"], "https://fuyera.com/#organization");
    assert.equal(org.logo.url, "https://fuyera.com/images/fuyera-logo.png");
    assert.equal(website.publisher["@id"], org["@id"]);
    assert.equal(page.about["@id"], org["@id"]);
    assert.deepEqual(org.contactPoint.map(({email, url}) => [email, url]), [
      ["hello@fuyera.com", `https://fuyera.com${prefix}/contact`],
      ["sales@fuyera.com", `https://fuyera.com${prefix}/contact#hardware-enquiries`],
      ["hello@fuyera.com", `https://fuyera.com${prefix}/support`],
    ]);
    assert.deepEqual(org.sameAs, ["https://x.com/FuyeraAI", "https://www.facebook.com/FuyeraAI", "https://www.linkedin.com/company/fuyera"]);
    assert.deepEqual(org.founder.sameAs, ["https://www.linkedin.com/in/ye-fu-408380418"]);
    const social = html.match(/<div class="footer-social"[^>]*>(.*?)<\/div>/s)[1];
    assert.deepEqual([...social.matchAll(/href="([^"]+)"/g)].map((m) => m[1]), [
      "https://x.com/FuyeraAI", "https://www.facebook.com/FuyeraAI", "https://www.linkedin.com/company/fuyera",
    ]);
    assert.equal(html.includes('class="founder-profile"'), path === "/company");
    for (const point of org.contactPoint) {
      assert.equal(point["@type"], "ContactPoint");
      assert.equal(/[\u3400-\u9fff]/.test(point.contactType), !!prefix);
    }
    if (path === "/contact" || path === "/company") {
      assert.equal(page["@type"], path === "/contact" ? "ContactPage" : "AboutPage");
      assert.equal(page.mainEntity["@id"], org["@id"]);
    }
    assert.equal(page.inLanguage, html.match(/<html lang="([^"]+)">/)[1]);
    assert.equal(page.url, html.match(/rel="canonical" href="([^"]+)"/)[1]);
    assert.equal(page.description, decode(html.match(/name="description" content="([^"]+)"/)[1]).replaceAll("&#39;", "'"));
    if (path === "/services") {
      const list = page.mainEntity;
      assert.equal(list["@type"], "ItemList");
      assert.equal(list.itemListElement.length, 5);
      assert.ok(list.itemListElement.some(({ item }) => item.url === page.url + "#firmware"));
      for (const { item } of list.itemListElement) {
        assert.equal(item["@type"], "Service");
        assert.equal(item.provider["@id"], org["@id"]);
        assert.ok(item.url.startsWith(page.url + "#"));
        const section = html.split(`id="${new URL(item.url).hash.slice(1)}"`)[1]?.split("</article>")[0];
        assert.ok(section && decodeText(section).includes(item.name), item.url);
        assert.ok(decodeText(section).includes(item.description), item.url);
      }
    }
    if (path === "/solutions/connected-equipment" || path === "/services/firmware-development") {
      assert.equal(page.mainEntity["@type"], "Service");
      assert.equal(page.mainEntity.url, page.url);
      assert.equal(page.mainEntity.provider["@id"], org["@id"]);
      assert.equal(page.mainEntity.description, page.description);
    }
    if (path === "/solutions/fleet-monitoring") {
      assert.equal(page.mainEntity["@type"], "SoftwareSourceCode");
      assert.equal(page.mainEntity.name, "Fleet Platform");
      for (const url of [page.mainEntity.codeRepository, page.mainEntity.url]) {
        assert.ok(html.includes(`href="${url}"`));
      }
      assert.ok(html.includes("Apache 2.0"));
      const poster = "/media/fleet-platform-poster.webp";
      assert.ok(html.includes(`rel="preload" as="image" href="${poster}"`));
      assert.equal((await fetch(base + poster)).status, 200);
      assert.doesNotMatch(html, /<iframe\b/);
    }
    if (path.startsWith("/solutions/") || path.startsWith("/services/")) {
      assert.equal(breadcrumb["@type"], "BreadcrumbList");
      assert.equal(page.breadcrumb["@id"], breadcrumb["@id"]);
      const items = breadcrumb.itemListElement;
      const parent = path.startsWith("/services/") ? "/services" : "/solutions";
      assert.deepEqual(items.map(i => i.item), [`https://fuyera.com${prefix}${parent}`, page.url]);
      const visible = html.match(/class="equipment-breadcrumb"[^>]*>(.*?)<\/nav>/s)[1];
      for (const item of items) assert.ok(visible.includes(item.name));
    } else assert.equal(breadcrumb, undefined);
  }
});
test("share cards match page language and have the advertised dimensions", async () => {
  const images = new Set();
  for (const path of paths) for (const prefix of ["", ...languagePaths]) {
    const html = await readFile(fileFor(prefix ? localizedPath(prefix, path) : path), "utf8");
    const url = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert.equal(new URL(url).origin, "https://fuyera.com");
    assert.ok(url.endsWith(`-${prefix || "en"}.png`));
    assert.ok(html.includes(`name="twitter:image" content="${url}"`));
    const locale = prefix || "en";
    const key = new URL(url).pathname.split("/").pop().slice(0, -(`-${locale}.png`.length));
    const [width, height] = projectHeaders.includes(key) ? [1600, 900] : [1200, 630];
    assert.ok(html.includes(`property="og:image:width" content="${width}"`));
    assert.ok(html.includes(`property="og:image:height" content="${height}"`));
    const alt = cards[key][locale].join(" — ").replaceAll("\n", " ");
    for (const tag of ["og:image:alt", "twitter:image:alt"]) {
      assert.ok(decode(html).includes(`"${tag}" content="${alt}"`), path);
    }
    if (path === "/contact" || path === "/support") assert.equal(key, path.slice(1));
    if (path === "/products/ambulance-ai") assert.equal(key, "mission");
    if (path === "/products/intelligent-operator") assert.equal(key, "operator");
    images.add(new URL(url).pathname);
  }
  assert.equal(images.size, Object.keys(cards).length * 3);
  for (const path of images) {
    const { format, width, height } = await sharp("dist" + path).metadata();
    assert.deepEqual([format, width, height], /\/(fleet|firmware)-/.test(path) ? ["png", 1600, 900] : ["png", 1200, 630], path);
  }
});
test("every internal link, anchor and local asset resolves in the static output", async () => {
  for (const route of paths) for (const prefix of ["", ...languagePaths]) {
    const path = prefix ? localizedPath(prefix, route) : route;
    const html = await readFile(fileFor(path), "utf8");
    for (const [, raw] of html.matchAll(/(?:href|src)="([^"\s]+)"/g)) {
      const href = decode(raw);
      if (!href.startsWith("/") && !href.startsWith("#")) continue;
      const url = new URL(href, base + path);
      const baseRoute = url.pathname.replace(/^\/zh-(?:hant|hans)(?=\/|$)/, "") || "/";
      if (url.hash || paths.includes(baseRoute)) {
        assert.ok(paths.includes(baseRoute), `${path}: ${href}`);
        if (url.hash) {
          const target = await readFile(fileFor(url.pathname), "utf8");
          assert.ok(
            target.includes(`id="${url.hash.slice(1)}"`),
            `${path}: ${href}`,
          );
        }
      } else await access("dist" + url.pathname);
    }
  }
});
test("unknown paths return an actual 404 and preserve recovery content", async () => {
  for (const path of ["/not-a-page", "/products/unknown", "/404.html"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 404);
    const html = await response.text();
    assert.match(html, /<h1>Page not found<\/h1>/);
    assert.match(html, /href="\/support"/);
    assert.match(html, /noindex,nofollow/);
    assert.doesNotMatch(html, /rel="canonical"/);
  }
});
test("deep links and trailing slash redirects preserve route and query", async () => {
  const response = await fetch(base + "/products/anchor/?from=test", {
    redirect: "manual",
  });
  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "/products/anchor?from=test");
  assert.match(
    await (await fetch(base + "/products/anchor")).text(),
    /Make each phone/,
  );
});
test("preview and production indexing policies are internally consistent", async () => {
  const robots = await readFile("dist/robots.txt", "utf8");
  const production = robots.includes("Allow: /");
  for (const prefix of ["", "/zh-hant", "/zh-hans"]) for (const path of paths) {
    const route = prefix + (prefix && path === "/" ? "" : path);
    const html = await readFile(fileFor(route), "utf8");
    assert.ok(html.includes(`content="${production ? "index,follow" : "noindex,nofollow"}"`));
  }
  const headers = await readFile("dist/_headers", "utf8");
  assert.match(headers, /\/assets\/\*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable/);
  assert.equal(headers.includes("X-Robots-Tag: noindex"), !production);
  const sitemap = await readFile("dist/sitemap.xml", "utf8");
  assert.equal((sitemap.match(/<loc>/g) || []).length, paths.length * 3);
  assert.doesNotMatch(sitemap, /404/);
  for (const path of paths) for (const prefix of ["", ...languagePaths]) {
    const route = prefix ? localizedPath(prefix, path) : path;
    assert.ok(sitemap.includes(`<loc>https://fuyera.com${route}</loc>`), route);
  }
});
test("the store is linked from every page, in the closest language", async () => {
  for (const [prefix, language] of [["", ""], ["zh-hant", "/zh-hant"], ["zh-hans", "/zh-hant"]]) for (const path of paths) {
    const html = await readFile(fileFor(prefix ? localizedPath(prefix, path) : path), "utf8");
    assert.match(html, new RegExp(`<nav id="main-navigation"(?:(?!</nav>)[\\s\\S])*<a href="https?://[^"/]+${language || "/"}"`), `${prefix}${path}`);
  }
  const home = await readFile("dist/index.html", "utf8");
  for (const path of ["modules", "chips", "systems", "custom"]) assert.match(home, new RegExp(`href="https?://[^"/]+/${path}"`));
});
test("contact and support use genuine email actions without pretend submission", async () => {
  for (const path of ["/contact", "/support"]) {
    const html = await readFile(fileFor(path), "utf8");
    assert.match(html, /mailto:hello@fuyera.com/);
    assert.doesNotMatch(html, /<form|message sent|successfully submitted/i);
  }
  const html = await readFile("dist/contact.html", "utf8");
  for (const prefix of ["", "/zh-hans", "/zh-hant"]) {
    const contact = await readFile(fileFor(prefix + "/contact"), "utf8");
    const links = [...contact.matchAll(/href="(mailto:hello@fuyera.com\?[^"]+)"/g)].map(m => decode(m[1]));
    assert.equal(links.length, 2);
    assert.equal(links[0], links[1]);
    const params = new URL(links[0]).searchParams;
    assert.ok(params.get("subject"));
    const body = params.get("body");
    assert.equal(body.split("\r\n\r\n").length, 4, "A general introduction needs only a short message and next step");
    assert.match(body, prefix ? /［.+］/ : /We’d like to \[.+\]/);
    assert.doesNotMatch(body, /What would you like to build/);
    assert.match(contact, /class="draft-preview"/);
    assert.doesNotMatch(contact, /\/chips#bom"|<a href="https?:\/\/[^"]*\/contact"/);
    const hardware = [...contact.matchAll(/href="(mailto:sales@fuyera.com\?[^"]+)"/g)].map(m => decode(m[1]));
    assert.equal(hardware.length, 2);
    assert.equal(hardware[0], hardware[1]);
    assert.match(new URL(hardware[0]).searchParams.get("body"), prefix ? /［.+］/ : /part numbers/);
  }
  assert.match(html, /Copy email/);
  assert.match(html, /role="status"/);
});
test("static pages expose working navigation and a general draft before scripts are ready", async () => {
  for (const prefix of ["", "/zh-hans", "/zh-hant"]) {
    const html = await readFile(fileFor(prefix + "/contact"), "utf8");
    assert.doesNotMatch(html, /classList.add\(["']js/);
    assert.match(html, /<details class="mobile-menu"><summary class="menu-toggle" aria-controls="main-navigation"/);
    assert.match(html, /class="inquiry-topic-picker" hidden/);
    assert.match(html, /<select id="enquiry-topic"[^>]* disabled/);
    assert.match(html, /<h2 aria-live="polite">(General project enquiry|通用项目咨询|一般項目查詢)<\/h2>/);
  }
});

test("shared URLs serve the chosen example and enquiry in the initial HTML, with canonical metadata", async () => {
  for (const prefix of ["", "/zh-hans", "/zh-hant"]) {
    const contact = prefix + "/contact";
    const home = prefix || "/";
    const contactHtml = await readFile(fileFor(contact), "utf8");
    const topics = [...contactHtml.matchAll(/<option value="([^"]+)"/g)].map(m => m[1]);
    assert.ok(topics.includes("firmware"));
    const subjects = new Set();
    for (const id of [...topics, "anchor"]) {
      const url = contact + "?topic=" + id;
      const response = await fetch(base + url);
      const html = await response.text();
      assert.equal(response.status, 200);
      assert.ok(html.includes(`data-selection="${url}"`));
      assert.ok(html.includes(`rel="canonical" href="https://fuyera.com${contact}"`));
      assert.ok(html.match(/<option value="([^"]+)" selected/)[1] === id);
      const subject = new URL(decode(html.match(/href="(mailto:hello@fuyera.com\?[^"]+)"/)[1])).searchParams.get("subject");
      assert.equal(subject, decodeText(html.match(/class="draft-preview".*?<strong>(.*?)<\/strong>/s)[1]));
      if (prefix) assert.match(subject, /[\u3400-\u9fff]/);
      subjects.add(subject);
    }
    assert.equal(subjects.size, topics.length + 1);
    for (const [id, target] of Object.entries({
      controller: "?topic=connected-equipment", monitoring: "?topic=vehicle-disinfection",
      review: "?topic=alarm-review", hardware: "#hardware-enquiries",
    })) {
      const html = await (await fetch(base + home + "?example=" + id)).text();
      assert.ok(html.includes(`class="slide slide-${id}" aria-hidden="false"`));
      assert.ok(html.includes(`class="button" href="${contact}${target}"`));
      assert.ok(html.includes(`rel="canonical" href="https://fuyera.com${home}"`));
      if (id === "hardware") {
        assert.ok(html.includes('as="image" href="/images/hardware-kit.webp" fetchPriority="high"'));
        assert.ok(html.includes(".slide-hardware img{background:url(data:image/webp;base64,"));
      }
    }
  }
});

test("selection assets are internal, unknown topics fall back and campaign tags stay out of drafts", async () => {
  const url = "/contact?topic=firmware&ref=product%20guide&utm_source=mail&extra=private-value";
  const html = await (await fetch(base + url)).text();
  assert.ok(html.includes('data-selection="/contact?topic=firmware&amp;ref=product+guide&amp;utm_source=mail"'));
  assert.ok(html.includes('href="/zh-hant/contact?topic=firmware&amp;ref=product+guide&amp;utm_source=mail"'));
  assert.doesNotMatch(html, /private-value/);
  assert.doesNotMatch(html.split("</head>")[0], /utm_source|_selections/);
  assert.doesNotMatch(html.match(/href="mailto:[^"]+"/)[0], /utm_source|product\+guide/);
  assert.equal((await fetch(base + "/_selections/en/topic/firmware")).status, 404);
  for (const route of ["/contact?topic=absent", "/solutions?topic=firmware", "/?example=absent"]) {
    const response = await fetch(base + route);
    assert.equal(response.status, 200);
    assert.doesNotMatch(await response.text(), /data-selection=/);
  }
});

test("support, app shortcuts and prototype enquiries provide localised, usable drafts", async () => {
  for (const prefix of ["", "/zh-hans", "/zh-hant"]) {
    const products = await readFile(fileFor(prefix + "/products"), "utf8");
    for (const id of ["anchor", "laofu-canvas"]) assert.ok(products.includes(`href="${prefix}/support#${id}"`));
    const help = await readFile(fileFor(prefix + "/support"), "utf8");
    assert.ok(help.includes(`href="${prefix}/contact#hardware-enquiries"`));
    for (const [slug, expected] of [["/support", 3], ["/products/ambulance-ai", 1], ["/products/intelligent-operator", 1], ["/products/laofu-canvas", 1]]) {
      const html = await readFile(fileFor(prefix + slug), "utf8");
      const drafts = new Set([...html.matchAll(/href="(mailto:hello@fuyera.com\?[^"]+)"/g)].map(m => decode(m[1])));
      assert.equal(drafts.size, expected, prefix + slug);
      for (const draft of drafts) {
        const params = new URL(draft).searchParams;
        assert.ok(params.get("subject"));
        assert.match(params.get("body"), prefix ? /［.+］/ : /\[.+\]/);
        assert.ok(draft.length < 1800);
      }
    }
  }
});

test("all project links have a selectable enquiry topic in each language", async () => {
  for (const prefix of ["", "zh-hans", "zh-hant"]) {
    const route = (path) => prefix ? localizedPath(prefix, path) : path;
    const contact = await readFile(fileFor(route("/contact")), "utf8");
    const options = contact.match(/<select id="enquiry-topic"[^>]*>(.*?)<\/select>/s)[1];
    const topics = new Set([...options.matchAll(/<option value="([^"]+)"/g)].map(m => m[1]));
    const incoming = new Set();
    for (const path of paths) {
      const html = await readFile(fileFor(route(path)), "utf8");
      for (const [, href] of html.matchAll(/href="([^"]*\/contact\?topic=[^"]+)"/g)) {
        const url = new URL(decode(href), base);
        assert.equal(url.pathname, route("/contact"));
        incoming.add(url.searchParams.get("topic"));
      }
    }
    assert.deepEqual(topics, incoming);
    for (const id of ["workflow-engineering", "product-engineering", "ambulance-ai", "intelligent-operator", "ai-integration", "alarm-review", "firmware", "fleet-monitoring"]) {
      assert.ok(topics.has(id), id);
    }
  }
});
test("no analytics, remote fonts or internal design documents ship in HTML", async () => {
  for (const path of paths) {
    const html = await readFile(fileFor(path), "utf8");
    assert.doesNotMatch(
      html,
      /googletagmanager|google-analytics|fonts.googleapis|WEBSITE_DESIGN_SPEC|\/Users\/|Fuyera_Positioning/,
    );
  }
  await access("dist/images/social-card.png");
  for (const name of [
    "CURRENT_CONTEXT.md",
    "WEBSITE_DESIGN_SPEC.md",
    "design",
  ]) {
    await assert.rejects(access("dist/" + name));
  }
});

test("solutions state their stage, apps link to their stores, and every solution leads to an enquiry", async () => {
  const software = await readFile("dist/products.html", "utf8");
  for (const slug of ["laofu-canvas", "anchor"]) assert.ok(software.includes(`href="/products/${slug}"`));
  const solutions = await readFile("dist/solutions.html", "utf8");
  for (const slug of ["ambulance-ai", "intelligent-operator"]) {
    assert.ok(solutions.includes(`href="/products/${slug}"`));
    const html = await readFile(`dist/products/${slug}.html`, "utf8");
    assert.match(html, /Current capabilities/);
    assert.ok(html.includes(`href="/contact?topic=${slug}"`));
    assert.match(html, slug === "ambulance-ai" ? /tested with synthetic events/ : /English speech recognition.*still need to be tested/);
    assert.match(html, /mailto:hello@fuyera.com\?subject=/);
    assert.doesNotMatch(html, /Buy now|Download now|clinically validated|certified medical/i);
  }
  for (const file of ["index", "solutions", "solutions/vehicle-disinfection"]) {
    const html = await readFile(`dist/${file}.html`, "utf8");
    assert.match(html, /prototype testing/);
    assert.doesNotMatch(html, /kills|99\.9|sterili|certified for|CE marked/i);
  }
  const detail = await readFile("dist/solutions/vehicle-disinfection.html", "utf8");
  assert.match(detail, /href="\/contact\?topic=vehicle-disinfection"/);
  assert.match(detail, /Requirements for disinfectants, electrical equipment and vehicle installations vary by country/);
  assert.match(detail, /designed to store records offline/);
  assert.match(detail, /Recovery needs to be tested/);
  assert.match(detail, /does not establish whether disinfection was effective/);
  const canvas = await readFile("dist/products/laofu-canvas.html", "utf8");
  assert.match(canvas, /href="https:\/\/apps.apple.com\/app\/laofu-canvas\/id6812587926"/);
  assert.doesNotMatch(canvas, /pending/i);
});

test("equipment readiness, sample data and enquiry routes remain explicit", async () => {
  const home = await readFile("dist/index.html", "utf8");
  assert.match(home, /not taking orders yet/);
  assert.doesNotMatch(home, /Buy the hardware|ready-made solution|faster than usual|Confirm and assign/i);
  assert.match(home, /Vehicle 05 triggered three low-fluid alerts this week/);
  const services = await readFile(fileFor("/services"), "utf8");
  assert.match(services, /fictional records/);
  assert.match(services, /href="\/contact\?topic=ai-integration"/);
  assert.match(services, /href="\/contact\?topic=alarm-review"/);
  for (const slug of ["vehicle-disinfection", "connected-equipment"]) {
    const detail = await readFile(fileFor(`/solutions/${slug}`), "utf8");
    const enquiry = `href="/contact?topic=${slug}"`;
    assert.ok(detail.split(enquiry).length >= 3, slug);
    if (slug === "vehicle-disinfection") {
      const intro = detail.split(enquiry)[0];
      assert.match(intro, /In use. Available in Chinese only/);
      assert.match(intro, /Sample screens only/);
      assert.match(intro, /prototype testing/);
      assert.match(intro, /local registration and certification/);
    } else {
      assert.match(detail, /id="acceptance"/);
      assert.match(detail, /missing or duplicated records/);
      assert.match(detail, /proposed acceptance test/);
      assert.match(detail, /Expected result/);
      assert.match(detail, /Can you develop just the firmware/);
    }
  }
});
test("the English edition contains no Chinese outside the company name and language menu", async () => {
  for (const path of [...paths, "/404"]) {
    const html = (await readFile(fileFor(path), "utf8")).replace(/<details class="language-switcher"[\s\S]*?<\/details>/g, "").replaceAll("孚烨纳智能科技有限公司", "");
    assert.doesNotMatch(html, /[\u3400-\u9fff]/, path);
  }
});

const languagePaths = ["zh-hant", "zh-hans"];
const localizedPath = (prefix, path) => `/${prefix}${path === "/" ? "" : path}`;
const decodeText = (text) => text.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replace(/\s+/g, " ").trim();

test("both Chinese editions have translated static HTML, metadata and reciprocal language links", async () => {
  for (const prefix of languagePaths) {
    const titles = new Set();
    const language = prefix === "zh-hant" ? "zh-Hant" : "zh-Hans";
    for (const path of paths) {
      const route = localizedPath(prefix, path);
      const response = await fetch(base + route);
      assert.equal(response.status, 200, route);
      const html = await response.text();
      assert.ok(html.includes(`<html lang="${language}">`), route);
      assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route);
      const title = html.match(/<title>(.*?)<\/title>/)[1];
      assert.match(title, /[\u4e00-\u9fff]/, route);
      assert.ok(!titles.has(title), title);
      titles.add(title);
      assert.ok(html.includes(`rel="canonical" href="https://fuyera.com${route}"`), route);
      for (const [lang, href] of [["en", path], ["zh-Hant", localizedPath("zh-hant", path)], ["zh-Hans", localizedPath("zh-hans", path)], ["x-default", path]]) {
        assert.ok(html.includes(`hreflang="${lang}" href="https://fuyera.com${href}"`), route);
      }
      // All local navigation stays in the selected language except the explicit switcher.
      const withoutSwitcher = html.replace(/<details class="language-switcher"[\s\S]*?<\/details>/g, "")
        .replace(/<link rel="preload" as="image" href="\/media\/[^"]+"[^>]*>/g, "");
      for (const [, href] of withoutSwitcher.matchAll(/href="(\/[^"\s]*)"/g)) {
        if (/^\/(assets|images|fonts)\//.test(href) || href === "/favicon.svg") continue;
        assert.ok(href.startsWith(`/${prefix}`), `${route}: ${href}`);
        const target = new URL(decode(href), base);
        assert.equal((await fetch(target)).status, 200, `${route}: ${href}`);
      }
    }
  }
  assert.match(await readFile("dist/index.html", "utf8"), /<html lang="en">/);
});

test("every rendered text and accessibility label has a Chinese translation or is an explicit proper name", async () => {
  const dictionary = JSON.parse(await readFile("src/locales/zh.json", "utf8"));
  for (const [key, pair] of Object.entries(dictionary)) {
    assert.equal(pair.length, 2, key);
    assert.ok(pair.every((value) => typeof value === "string" && value.length > 0), key);
  }
  const unchanged = new Set(["Fuyera", "Fuyera Intelligence", "Fuyera Intelligence Limited", "© 2026 Fuyera Intelligence Limited", "FUYERA INTELLIGENCE", "FUYERA ANCHOR", "Anchor", "laofu canvas", "Fu Ye", "FY", "iPhone & iPad", "iOS / iPadOS 17+", "English", "繁體中文", "简体中文", "hello@fuyera.com"]);
  for (const path of [...paths, "/404"]) {
    const english = await readFile(fileFor(path), "utf8");
    const body = english.match(/<body>([\s\S]*?)<\/body>/)[1];
    const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => decodeText(m[1]));
    texts.push(...[...body.matchAll(/(?:alt|aria-label)="([^"]+)"/g)].map((m) => decodeText(m[1])));
    for (const key of texts.filter((text) => /[A-Za-z\u4e00-\u9fff]/.test(text) && !unchanged.has(text))) {
      assert.ok(Object.hasOwn(dictionary, key), `${path}: Missing translation: ${key}`);
      for (const [index, prefix] of [[0, "zh-hans"], [1, "zh-hant"]]) {
        const translated = decodeText(await readFile(`dist${localizedPath(prefix, path)}.html`, "utf8"));
        assert.ok(translated.includes(dictionary[key][index]), `${prefix}${path}: Untranslated: ${key}`);
      }
    }
  }
});

test("localized missing pages and legacy HTML addresses preserve language, query and status", async () => {
  for (const prefix of languagePaths) {
    const response = await fetch(`${base}/${prefix}/products/missing`);
    assert.equal(response.status, 404);
    const html = await response.text();
    assert.ok(html.includes(`href="/${prefix}/products"`));
    assert.doesNotMatch(html, /rel="canonical"|hreflang="x-default"/);
    assert.match(html, /noindex,nofollow/);
  }
  for (const route of ["/products/intelligent-operator", "/zh-hant/products/intelligent-operator", "/zh-hans/products/laofu-canvas", "/zh-hant"]) {
    const response = await fetch(`${base}${route}.html?from=shared`, { redirect: "manual" });
    assert.equal(response.status, 308);
    assert.equal(response.headers.get("location"), `${route}?from=shared`);
  }
});

test("released software entities identify the app, platform, distribution and developer", async () => {
  const apps = [
    ["anchor", "Fuyera Anchor", ["iOS", "iPadOS"], "https://apps.apple.com/gb/app/fuyera-anchor/id6761323790"],
    ["laofu-canvas", "laofu canvas", ["macOS"], "https://apps.apple.com/app/laofu-canvas/id6812587926"],
  ];
  for (const [slug, name, operatingSystem, downloadUrl] of apps) for (const prefix of ["", "/zh-hans", "/zh-hant"]) {
    const html = await readFile(fileFor(`${prefix}/products/${slug}`), "utf8");
    const [org, , page] = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
    const app = page.mainEntity;
    assert.equal(app["@type"], "SoftwareApplication");
    assert.equal(app["@id"], `https://fuyera.com/products/${slug}#software`);
    assert.equal(app.name, name);
    assert.deepEqual(app.operatingSystem, operatingSystem);
    assert.equal(app.downloadUrl, downloadUrl);
    assert.ok(html.includes(`href="${downloadUrl}"`));
    assert.equal(app.url, page.url);
    assert.equal(app.description, page.description);
    assert.equal(app.publisher["@id"], org["@id"]);
    assert.equal(app.author["@id"], org["@id"]);
    assert.equal(app.mainEntityOfPage["@id"], page["@id"]);
    assert.equal(org.address, undefined, "Hong Kong registration is not an office address");
    for (const property of ["aggregateRating", "offers", "softwareVersion"]) assert.equal(app[property], undefined);
  }
  for (const slug of ["ambulance-ai", "intelligent-operator"]) for (const prefix of ["", "/zh-hans", "/zh-hant"]) {
    const html = await readFile(fileFor(`${prefix}/products/${slug}`), "utf8");
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
    assert.equal(graph[2].mainEntity, undefined, "Engineering prototypes must not acquire a released-app entity");
    if (slug === "ambulance-ai") assert.match(graph[2].description, /AI assistance is planned|AI 辅助仍在规划|AI 輔助仍在規劃/);
  }
});

const productionFixture = () => ({
  pages: [
    { path: "/", notFound: false, html: '<meta name="robots" content="index,follow"><link rel="canonical" href="https://fuyera.com/">' },
    { path: "/404", notFound: true, html: '<meta name="robots" content="noindex,nofollow">' },
  ],
  sitemap: '<urlset><url><loc>https://fuyera.com/</loc></url></urlset>',
  robots: "User-agent: *\nAllow: /\nSitemap: https://fuyera.com/sitemap.xml\n",
  headers: "/*\n  X-Content-Type-Options: nosniff\n",
  assets: [["app.js", 'const store="https://store.fuyera.com";']],
});

test("production artifact guard accepts formal links and keeps 404 pages unindexed", () => {
  assert.doesNotThrow(() => validateProductionConfig({ origin: "https://fuyera.com", store: "https://store.fuyera.com" }));
  const valid = productionFixture();
  valid.assets.push(["vendor.js", 'const errors="https://react.dev/errors/";']);
  assert.doesNotThrow(() => validateProductionArtifacts(valid));
  for (const store of ["http://127.0.0.1:8140", "https://preview-store.pages.dev", "https://store.fuyera.com.evil.example"]) {
    assert.throws(() => validateProductionConfig({ origin: "https://fuyera.com", store }), /Production requires/);
  }
});

test("production artifact guard rejects preview URLs in emitted HTML and JavaScript", () => {
  for (const url of ["http://127.0.0.1:8140", "http://localhost:8140", "http://[::1]:8140", "http://2130706433:8140", "//192.168.1.2:8140", "https://branch.fuyera.pages.dev", "https://preview.fuyera.com", "https://dev.fuyera.com", "http://store.fuyera.com"]) {
    for (const inAsset of [false, true]) {
      const fixture = productionFixture();
      if (inAsset) fixture.assets.push(["leaked.js", `const store="${url}";`]);
      else fixture.pages[0].html += `<a href="${url}">Store</a>`;
      assert.throws(() => validateProductionArtifacts(fixture), /Non-production URL/, url);
    }
  }
});

test("production artifact guard rejects inconsistent indexing, canonicals and sitemap", () => {
  const mutations = [
    (f) => { f.pages[0].html = f.pages[0].html.replace("index,follow", "noindex,nofollow"); },
    (f) => { f.pages[0].html += '<meta name="googlebot" content="noindex">'; },
    (f) => { f.pages[1].html = '<meta name="robots" content="index,follow">'; },
    (f) => { f.pages[0].html = f.pages[0].html.replace("https://fuyera.com/", "https://fuyera.com/wrong"); },
    (f) => { f.sitemap = '<urlset><url><loc>https://fuyera.com/404</loc></url></urlset>'; },
    (f) => { f.sitemap = f.sitemap.replace("</urlset>", '<url><loc>https://fuyera.com/</loc></url></urlset>'); },
    (f) => { f.robots = "User-agent: *\nDisallow: /\n"; },
    (f) => { f.headers += "  X-Robots-Tag: noindex, nofollow\n"; },
  ];
  for (const mutate of mutations) {
    const fixture = productionFixture();
    mutate(fixture);
    assert.throws(() => validateProductionArtifacts(fixture));
  }
});

test("service and prototype enquiries preserve the buyer’s choice in all languages", async () => {
  for (const prefix of ["", "/zh-hans", "/zh-hant"]) {
    const page = path => readFile(fileFor(prefix + path), "utf8");
    const [services, technology, solutions] = await Promise.all(["/services", "/technology", "/solutions"].map(page));
    for (const html of [services, technology]) {
      const footer = html.split('class="project-cta"')[1].split("</section>")[0];
      assert.ok(footer.includes(`href="${prefix}/contact"`));
      assert.doesNotMatch(footer, /contact\?topic=/);
    }
    const sections = [...services.matchAll(/<article class="service-detail" id="([^"]+)">([\s\S]*?)<\/article>/g)];
    assert.equal(sections.length, 5);
    for (const [, id, section] of sections) {
      assert.ok(section.split("</dl>")[1].includes(`href="${prefix}/contact?topic=${id}"`), id);
    }
    for (const slug of ["ambulance-ai", "intelligent-operator"]) {
      const link = `href="${prefix}/contact?topic=${slug}"`;
      const html = await page("/products/" + slug);
      const hero = html.split('class="solution-hero"')[1].split("</section>")[0];
      assert.ok(technology.includes(link) && solutions.includes(link) && hero.includes(link), slug);
      assert.ok(html.includes('id="project-enquiry"'));
      if (slug === "ambulance-ai") assert.match(hero, /AI-assisted review is planned|AI 辅助复核仍在规划|AI 輔助覆核仍在規劃/);
    }
    assert.ok(technology.includes(`href="${prefix}/products/laofu-canvas#canvas-enquiry"`));
  }
});

test("the outage example offers a localised worksheet with blank observation and evidence fields", async () => {
  for (const language of ["en", ...languagePaths]) {
    const prefix = language === "en" ? "" : "/" + language;
    const page = await readFile(fileFor(prefix + "/solutions/connected-equipment"), "utf8");
    const file = `${prefix}/downloads/pump-outage.csv`;
    assert.ok(page.includes(`href="${file}"`));
    const response = await fetch(base + file);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("Content-Type"), /text\/csv/);
    const rows = (await response.text()).trim().split("\n");
    assert.match(rows[0], language === "en" ? /Blank worksheet/ : language === "zh-hans" ? /空白记录表/ : /空白記錄表/);
    assert.ok(rows.slice(2).every(row => row.endsWith(",,")));
    assert.ok(rows.filter(row => row.includes("62%")).length >= 2);
  }
});
