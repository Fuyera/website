// Optional browser regression suite. Run against a local build with Playwright available.
import assert from "node:assert/strict";
import { once } from "node:events";
import { createRequire } from "node:module";
import { after, test } from "node:test";
const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch();
process.env.PORT = "0";
const { server } = await import("../scripts/preview.mjs");
if (!server.listening) await once(server, "listening");
const base = `http://127.0.0.1:${server.address().port}`;
after(async () => {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
});

const languages = ["", "/zh-hans", "/zh-hant"];
const normalise = text => text.replaceAll("\r", "");
const picker = "#enquiry-topic";
const current = (page, id) => page.waitForFunction(id =>
  document.querySelector("#enquiry-topic:enabled")?.value === id, id);

async function mobile(t, { width = 390, grant = false, scripts, disabled = false } = {}) {
  const ctx = await browser.newContext({
    viewport: { width, height: width === 320 ? 625 : 844 }, isMobile: true,
    hasTouch: true, reducedMotion: "reduce", javaScriptEnabled: !disabled,
    permissions: grant ? ["clipboard-read", "clipboard-write"] : [],
  });
  const errors = [];
  ctx.on("page", page => {
    page.on("pageerror", error => {
      // Some cases deliberately block the language module to exercise static HTML.
      if (scripts && /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i.test(error.message)) return;
      errors.push(error.message);
    });
    page.on("console", message => {
      if (message.type() === "error" && /hydrat|server rendered HTML/i.test(message.text())) errors.push(message.text());
    });
  });
  t.after(async () => {
    await ctx.close();
    assert.deepEqual(errors, [], "Pages must hydrate without runtime errors");
  });
  await ctx.route("**/*", route => {
    const request = route.request();
    if (new URL(request.url()).origin !== base || request.method() !== "GET") return route.abort();
    if (scripts && request.resourceType() === "script") return scripts(route);
    return route.continue();
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  return page;
}

async function readDraft(panel) {
  const href = await panel.locator(".button").getAttribute("href");
  const params = new URL(href).searchParams;
  assert.equal(await panel.locator(".email-address").getAttribute("href"), href);
  assert.ok(href.length < 1800);
  const subject = params.get("subject");
  const body = params.get("body");
  assert.equal(await panel.locator(".draft-preview strong").textContent(), subject);
  const preview = await panel.locator(".draft-text").evaluateAll(nodes => nodes.map(node =>
    [...node.children].map(line => line.textContent).join("\n")).join("\n\n"));
  assert.equal(preview, normalise(body));
  const lang = await panel.evaluate(node => node.lang || document.documentElement.lang);
  const [to, title] = lang === "en" ? ["To:", "Subject:"] : ["收件人：", lang === "zh-Hans" ? "主题：" : "主旨："];
  return { subject, body, text: normalise(`${to} ${new URL(href).pathname}\n${title} ${subject}\n\n${body}`) };
}

for (const language of languages) {
  test(`all project drafts match their preview, clipboard and project links in ${language || "English"}`, async t => {
    const page = await mobile(t, { grant: true, width: 320 });
    await page.goto(base + language + "/contact?topic=unknown&ref=example#main");
    await current(page, "");
    const direct = await page.context().newPage();
    const topics = await page.locator(picker + " option").evaluateAll(nodes => nodes.map(node => node.value));
    assert.equal(topics.length, 12);
    assert.ok(topics.includes("fleet-monitoring"));
    assert.ok(topics.includes("firmware"));
    const bodies = new Set();
    const panel = page.locator(".email-panel");
    for (const id of topics) {
      await page.selectOption(picker, id);
      await current(page, id);
      const { subject, body, text } = await readDraft(panel);
      if (id) assert.ok(subject.startsWith(await panel.locator("h2").textContent()), id);
      assert.match(body, language ? /［.+］/ : /\[.+\]/);
      if (language) assert.doesNotMatch(body, /We’d|Could you|Hello Fuyera/);
      if (id === "connected-equipment") {
        assert.match(body, language ? /沿用[現现]有控制器/ : /reuse our existing controller/);
        assert.doesNotMatch(body, /prototype|production|样机|樣機|量产|量產/i);
      }
      if (id === "hardware-engineering") assert.match(body, language ? /原型|样机|樣機/ : /prototypes/);
      if (id === "firmware") {
        assert.match(subject, /firmware|固件|韌體/i);
        assert.match(body, language ? /版本/ : /version/);
        assert.match(body, language ? /[验驗]收/ : /Acceptance test/);
        assert.doesNotMatch(body, /production|prototype|样机|樣機|量产|量產/i);
      }
      bodies.add(body);
      await direct.goto(base + language + "/contact" + (id ? "?topic=" + id : ""));
      await current(direct, id);
      assert.equal((await readDraft(direct.locator(".email-panel"))).text, text);
      await page.bringToFront();
      await panel.locator(".copy-button").first().tap();
      await panel.locator(".copy-status:not(:empty)").waitFor();
      assert.equal(normalise(await page.evaluate(() => navigator.clipboard.readText())), text);
      assert.equal(new URL(page.url()).searchParams.get("ref"), "example");
      assert.equal(new URL(page.url()).hash, "#main");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
      const labelFits = await page.locator(picker).evaluate(select => {
        const ctx = document.createElement("canvas").getContext("2d");
        const style = getComputedStyle(select);
        ctx.font = style.font;
        const available = select.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        return ctx.measureText(select.selectedOptions[0].textContent).width <= available;
      });
      assert.ok(labelFits, id);
    }
    assert.equal(bodies.size, topics.length);
    await panel.locator(".draft-preview summary").tap();
    const { body, subject } = await readDraft(panel);
    for (const [selector, expected] of [[".copy-body", body], [".copy-subject", subject]]) {
      await panel.locator(selector).tap();
      await page.waitForFunction(expected => navigator.clipboard.readText().then(text =>
        text.replaceAll("\r", "") === expected), normalise(expected));
    }
    await panel.locator(".copy-button").last().tap();
    await page.waitForFunction(async () => await navigator.clipboard.readText() === "hello@fuyera.com");
    await page.goBack();
    await current(page, topics.at(-2));
    await page.reload();
    await current(page, topics.at(-2));
    await page.locator(".language-switcher summary").tap();
    await page.locator(`.language-switcher a[lang="${language ? "en" : "zh-Hant"}"]`).tap();
    await current(page, topics.at(-2));
  });
}

for (const mode of ["delayed", "blocked", "dictionary", "disabled"]) {
  test(`selected project drafts and native menus survive ${mode} scripts`, async t => {
    let resume;
    const wait = new Promise(resolve => { resume = resolve; });
    const page = await mobile(t, { disabled: mode === "disabled", scripts: async route => {
      if (mode === "delayed") { await wait; return route.continue(); }
      if (mode === "dictionary" && !route.request().url().includes("/assets/zh-")) return route.continue();
      return route.abort();
    } });
    await page.addInitScript(() => document.addEventListener("click", event => {
      const link = event.target.closest('a[href^="mailto:"]');
      if (!link) return;
      event.preventDefault();
      window.__enquiryMail = link.href;
    }, true));
    let lastDraft;
    try {
      for (const prefix of mode === "dictionary" ? languages.slice(1) : languages) {
        for (const [id, expectedSubject] of [
          ["ambulance-ai", /Ambulance AI System|救护车|救護車/],
          ["vehicle-disinfection", /disinfection|消毒/i],
          ["fleet-monitoring", /fleet|车队|車隊/i],
          ["firmware", /firmware|固件|韌體/i],
        ]) {
          await page.goto(base + prefix + "/contact?topic=" + id, { waitUntil: mode === "delayed" ? "commit" : "load" });
          const panel = page.locator(".email-panel");
          await panel.waitFor();
          assert.equal(await page.isVisible(picker), false);
          assert.equal(await page.isEnabled(picker), false);
          assert.equal(await panel.locator(".copy-button").first().isVisible(), false);
          lastDraft = await readDraft(panel);
          assert.match(lastDraft.subject, expectedSubject);
          if (prefix) assert.doesNotMatch(lastDraft.body, /We’d|Could you|Hello Fuyera/);
          if (id === "firmware") assert.doesNotMatch(lastDraft.body, /production|量产|量產/i);
          if (mode !== "disabled") {
            await panel.locator(".button").tap();
            assert.equal(await page.evaluate(() => window.__enquiryMail), await panel.locator(".button").getAttribute("href"));
          }
          await panel.locator(".draft-preview summary").tap();
          assert.ok(await panel.locator(".draft-text").first().isVisible());
          await panel.locator(".draft-preview summary").tap();
          await page.locator(".menu-toggle").tap();
          await page.locator(".main-navigation").waitFor();
          await page.locator(".menu-toggle").tap();
        }
      }
    } finally {
      resume();
    }
    if (mode === "delayed") {
      await current(page, "firmware");
      assert.deepEqual(await readDraft(page.locator(".email-panel")), lastDraft);
      await page.selectOption(picker, "product-engineering");
      await current(page, "product-engineering");
      assert.match((await readDraft(page.locator(".email-panel"))).subject, /原型/);
    }
  });
}

for (const mode of ["disabled", "delayed"]) {
  test(`a shared hardware link keeps its sales destination from the first HTML with ${mode} scripts`, async t => {
    let resume;
    let released = false;
    const gate = new Promise(resolve => { resume = () => { released = true; resolve(); }; });
    const page = await mobile(t, { width: 320, disabled: mode === "disabled", scripts: async route => {
      if (!released) await gate;
      return route.continue();
    } });
    try {
      for (const [index, language] of languages.entries()) {
        await page.goto(base + language + "/?example=hardware&ref=shared-catalogue", { waitUntil: "commit" });
        const slide = page.locator('.slide-hardware[aria-hidden="false"]');
        await slide.waitFor();
        assert.equal(await page.locator(".showcase .button").getAttribute("href"), language + "/contact#hardware-enquiries");
        const positions = await page.locator(".slide-controls a").evaluateAll(links => links.map(link => {
          const rect = link.getBoundingClientRect();
          return { width: rect.width, top: rect.top, left: rect.left };
        }));
        assert.equal(positions.length, 4);
        for (const link of positions) assert.ok(link.width > 100, "Static choices must not occupy the playback button's narrow column");
        assert.ok(Math.abs(positions[0].top - positions[1].top) < 2);
        assert.ok(Math.abs(positions[2].top - positions[3].top) < 2);
        assert.ok(positions[2].top > positions[0].top);
        await page.waitForFunction(() => document.querySelector(".slide-hardware img")?.naturalWidth > 0);
        const more = page.locator(".showcase .home-actions a.text-link");
        assert.ok(await more.isVisible(), "Learning about a solution must be available beside the enquiry on phones");
        if (mode === "disabled") {
          const nextLanguage = ["zh-Hans", "zh-Hant", "en"][index];
          await page.locator(".language-switcher summary").tap();
          await page.locator(`.language-switcher a[lang="${nextLanguage}"]`).tap();
          await page.waitForSelector(`html[lang="${nextLanguage}"]`);
          assert.equal(new URL(page.url()).searchParams.get("example"), "hardware");
          assert.equal(new URL(page.url()).searchParams.get("ref"), "shared-catalogue");
          await page.locator('.slide-hardware[aria-hidden="false"]').waitFor();
        }
        const target = await page.locator(".showcase .button").getAttribute("href");
        await page.locator(".showcase .button").tap();
        await page.waitForURL(base + target, { waitUntil: "commit" });
        const sales = page.locator("#hardware-enquiries .button");
        await sales.waitFor();
        assert.match(await sales.getAttribute("href"), /^mailto:sales@fuyera\.com\?/);
        await page.waitForFunction(() => {
          const button = document.querySelector("#hardware-enquiries .button").getBoundingClientRect();
          return button.top >= 0 && button.bottom <= window.innerHeight;
        });
        await page.locator(".language-switcher summary").tap();
        const languageLinks = page.locator(".language-switcher a:visible");
        assert.equal(await languageLinks.count(), 3);
        for (const href of await languageLinks.evaluateAll(nodes => nodes.map(node => node.href))) {
          assert.equal(new URL(href).hash, "#hardware-enquiries");
        }
      }
    } finally {
      resume();
    }
    if (mode === "delayed") {
      await page.goto(base + "/zh-hans?example=hardware&ref=shared-catalogue");
      await page.locator(".slides[data-ready]").waitFor();
      await page.locator('.slide-hardware[aria-hidden="false"]').waitFor();
      assert.equal(await page.locator(".showcase .button").getAttribute("href"), "/zh-hans/contact#hardware-enquiries");
    }
  });
}

test("firmware links keep the enquiry specific through reload and language changes", async t => {
  const page = await mobile(t, { width: 320 });
  for (const [index, language] of languages.entries()) {
    for (const path of ["/solutions/connected-equipment", "/services#firmware"]) {
      await page.goto(base + language + path);
      const link = page.locator(`main a[href="${language}/contact?topic=firmware"]`).first();
      await link.tap();
      await current(page, "firmware");
      const draft = await readDraft(page.locator(".email-panel"));
      assert.match(draft.subject, /firmware|固件|韌體/i);
      assert.doesNotMatch(draft.body, /prototypes|production|样机|樣機|量产|量產/i);
      await page.reload();
      await current(page, "firmware");
      assert.deepEqual(await readDraft(page.locator(".email-panel")), draft);
      const nextLanguage = ["zh-Hans", "zh-Hant", "en"][index];
      await page.locator(".language-switcher summary").tap();
      await page.locator(`.language-switcher a[lang="${nextLanguage}"]`).tap();
      await current(page, "firmware");
      assert.match((await readDraft(page.locator(".email-panel"))).subject, /firmware|固件|韌體/i);
      assert.equal(new URL(page.url()).searchParams.get("topic"), "firmware");
    }
  }
});

for (const width of [320, 390]) {
  test(`manual copy keeps feedback and selected text together at ${width}px`, async t => {
    const page = await mobile(t, { width });
    for (const language of languages) {
      await page.goto(base + language + "/contact?topic=intelligent-operator");
      await current(page, "intelligent-operator");
      const panel = page.locator(".email-panel");
      const { text, body, subject } = await readDraft(panel);
      for (const [index, [selector, expected]] of [
        [".copy-button:first-of-type", text], [".copy-body", normalise(body)],
        [".copy-subject", subject], [".draft-preview .copy-button:last-of-type", "hello@fuyera.com"],
      ].entries()) {
        if (index === 1) await panel.locator(".draft-preview summary").tap();
        await panel.locator(selector).first().tap();
        const field = panel.locator("textarea");
        await field.waitFor();
        await page.waitForFunction(expected => {
          const area = document.querySelector(".email-panel textarea");
          return area?.value.slice(area.selectionStart, area.selectionEnd) === expected;
        }, expected);
        const rect = await panel.locator(".copy-feedback").boundingBox();
        assert.ok(rect.y >= 0 && rect.y + rect.height <= page.viewportSize().height + 1);
      }
    }
  });
}

test("changing language and viewport preserves the selected solution and enquiry", async t => {
  const page = await mobile(t);
  await page.goto(base + "/?ref=example");
  await page.locator(".slide-controls button").nth(1).tap();
  for (const lang of ["zh-Hant", "zh-Hans", "en"]) {
    await page.waitForURL(/example=monitoring/);
    await page.locator(".language-switcher summary").tap();
    await page.locator(`.language-switcher a[lang="${lang}"]`).tap();
    await page.waitForSelector(`html[lang="${lang}"] .slide-monitoring[aria-hidden=false]`);
    await page.waitForFunction(() => {
      const slides = document.querySelector(".slides");
      return Math.abs(slides.scrollLeft - slides.clientWidth) < 2;
    });
    assert.match(await page.locator(".showcase .button").getAttribute("href"), /contact\?topic=vehicle-disinfection$/);
    assert.equal(new URL(page.url()).searchParams.get("ref"), "example");
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.reload();
  await page.waitForSelector(".slide-monitoring[aria-hidden=false]");
});

test("changing a hardware enquiry to an engineering topic survives language changes and shared links", async t => {
  const page = await mobile(t);
  const shared = await page.context().newPage();
  const topic = "vehicle-disinfection";
  const assertEngineeringEnquiry = async target => {
    await current(target, topic);
    const url = new URL(target.url());
    assert.notEqual(url.hash, "#hardware-enquiries");
    assert.equal(url.searchParams.get("topic"), topic);
    assert.equal(url.searchParams.get("ref"), "hardware-catalogue");
    assert.equal(url.searchParams.get("utm_source"), "store");
    const address = target.locator(".email-panel .email-address");
    assert.match(await address.getAttribute("href"), /^mailto:hello@fuyera\.com\?/);
    assert.match(await target.locator(".email-panel .button").getAttribute("href"), /^mailto:hello@fuyera\.com\?/);
    const draft = await readDraft(target.locator(".email-panel"));
    assert.ok(draft.subject.startsWith(await target.locator(".email-panel h2").textContent()));
    await target.waitForFunction(() => {
      const address = document.querySelector(".email-panel .email-address");
      if (!address) return false;
      const rect = address.getBoundingClientRect();
      return rect.height > 0 && rect.top >= 0 && rect.bottom <= innerHeight;
    });
  };
  for (const [index, language] of languages.entries()) {
    await page.goto(base + language + "/contact?ref=hardware-catalogue&utm_source=store#hardware-enquiries");
    await current(page, "");
    assert.match(await page.locator("#hardware-enquiries .button").getAttribute("href"), /^mailto:sales@fuyera\.com\?/);
    await page.locator(picker).scrollIntoViewIfNeeded();
    await page.selectOption(picker, topic);
    await assertEngineeringEnquiry(page);
    await shared.goto(page.url());
    await assertEngineeringEnquiry(shared);
    await page.bringToFront();
    const nextLanguage = ["zh-Hans", "zh-Hant", "en"][index];
    await page.locator(".language-switcher summary").tap();
    await page.locator(`.language-switcher a[lang="${nextLanguage}"]`).tap();
    await page.waitForSelector(`html[lang="${nextLanguage}"]`);
    await assertEngineeringEnquiry(page);
    await shared.goto(page.url());
    await assertEngineeringEnquiry(shared);
  }
});

test("selecting Hardware immediately updates its enquiry during normal carousel motion", async t => {
  const page = await mobile(t);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const language of languages) {
    await page.goto(base + language + "/?ref=hardware-catalogue");
    await page.locator(".slides[data-ready]").waitFor();
    assert.equal(await page.locator(".slide-controller").getAttribute("aria-hidden"), "false");
    const primary = page.locator(".showcase .button");
    assert.equal(await primary.getAttribute("href"), language + "/contact?topic=connected-equipment");
    const hardwareLabel = await page.locator(".slide-hardware").getAttribute("aria-label");
    await page.getByRole("button", { name: hardwareLabel, exact: true }).tap();
    // Read immediately after the tap. Waiting for the scroll or URL would hide the regression.
    assert.equal(await primary.getAttribute("href"), language + "/contact#hardware-enquiries");
    await primary.tap();
    await page.waitForURL(url => url.pathname === language + "/contact" && url.hash === "#hardware-enquiries");
    const sales = page.locator("#hardware-enquiries .button");
    assert.match(await sales.getAttribute("href"), /^mailto:sales@fuyera\.com\?/);
    await page.waitForFunction(() => {
      const address = document.querySelector("#hardware-enquiries .sales-address");
      if (!address) return false;
      const rect = address.getBoundingClientRect();
      return rect.height > 0 && rect.top >= 0 && rect.bottom <= innerHeight;
    });
  }
});

async function swipeLeft(page) {
  const track = page.locator(".slides");
  await track.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const rect = await track.boundingBox();
  const session = await page.context().newCDPSession(page);
  const touch = (type, fraction) => session.send("Input.dispatchTouchEvent", {
    type, touchPoints: type === "touchEnd" ? [] : [{ x: rect.x + rect.width * fraction, y: rect.y + rect.height / 2 }],
  });
  try {
    await touch("touchStart", 0.85);
    // Keep the swipe slow enough to advance one snap point, not fling to the end.
    for (let i = 1; i <= 14; i++) {
      await touch("touchMove", 0.85 - i * 0.05);
      await page.waitForTimeout(25);
    }
    await touch("touchEnd");
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  } finally {
    await session.detach();
  }
}

for (const language of languages) {
  test(`a delayed script cannot separate a slide from its enquiry in ${language || "English"}`, async t => {
    let resume;
    const gate = new Promise(resolve => { resume = resolve; });
    const page = await mobile(t, { scripts: async route => {
      if (!language || route.request().url().includes("/assets/zh-")) await gate;
      return route.continue();
    } });
    const primary = page.locator(".showcase .button");
    const track = page.locator(".slides");
    try {
      await page.goto(base + language + "/?ref=pilot", { waitUntil: "commit" });
      await track.waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator(".slide-controls a").count(), 4);
      await swipeLeft(page);
      assert.equal(await track.evaluate(el => el.scrollLeft), 0);
      assert.equal(await primary.getAttribute("href"), language + "/contact?topic=connected-equipment");
    } finally {
      resume();
    }
    await page.waitForSelector(".slides[data-ready]");
    for (const [index, [slide, target]] of [
      ["controller", "?topic=connected-equipment"], ["monitoring", "?topic=vehicle-disinfection"],
      ["review", "?topic=alarm-review"], ["hardware", "#hardware-enquiries"],
    ].entries()) {
      if (index) await swipeLeft(page);
      const selected = page.locator(`.slide-${slide}[aria-hidden=false]`);
      await selected.waitFor();
      await page.waitForFunction(index => {
        const el = document.querySelector(".slides");
        return Math.abs(el.scrollLeft - el.clientWidth * index) < 2;
      }, index);
      assert.equal(await primary.getAttribute("href"), language + "/contact" + target);
      assert.equal(await selected.locator("figcaption a").getAttribute("href"), await page.locator(".showcase .text-link").getAttribute("href"));
      assert.equal(await page.locator(".slide-controls button").nth(index).getAttribute("aria-pressed"), "true");
      const links = await page.locator(".language-switcher a").evaluateAll(nodes => nodes.map(a => a.href));
      for (const link of links) {
        assert.equal(new URL(link).searchParams.get("example"), index ? slide : null);
        assert.equal(new URL(link).searchParams.get("ref"), "pilot");
      }
    }
    await primary.tap();
    await page.waitForURL(/#hardware-enquiries$/);
    const hardware = page.locator("#hardware-enquiries");
    assert.match(await hardware.locator(".button").getAttribute("href"), /^mailto:sales@fuyera\.com\?/);
    await page.goBack();
    await page.waitForSelector(".slide-hardware[aria-hidden=false]");
    assert.equal(await primary.getAttribute("href"), language + "/contact#hardware-enquiries");
    await page.reload();
    await page.waitForSelector(".slide-hardware[aria-hidden=false]");
    assert.ok(await track.evaluate(el => Math.abs(el.scrollLeft - el.clientWidth * 3) < 2));
  });
}

test("static product examples remain readable and interactive ones preserve the source", async t => {
  const offline = await mobile(t, { disabled: true, width: 320 });
  const page = await mobile(t, { width: 320 });
  for (const lang of languages) {
    for (const slug of ["ambulance-ai", "intelligent-operator", "laofu-canvas"]) {
      const href = base + lang + "/products/" + slug;
      await offline.goto(href);
      if (slug === "laofu-canvas") {
        await offline.locator(".canvas-presentation img").waitFor();
        assert.match(await offline.locator("#canvas-enquiry a[href^='mailto:']").getAttribute("href"), /^mailto:hello@fuyera\.com/);
        continue;
      }
      const sample = offline.locator(".product-demo");
      await sample.waitFor();
      assert.equal(await sample.locator("button").count(), 0);
      await page.goto(href);
      const demo = page.locator(".product-demo");
      await demo.locator("button").first().waitFor();
      if (slug === "ambulance-ai") {
        assert.match(await sample.innerText(), /09:04[\s\S]*09:06[\s\S]*09:03/);
        await demo.locator("button").nth(1).tap();
        assert.doesNotMatch(await demo.locator(".demo-result").innerText(), /09:03/);
        await demo.locator("button").last().tap();
        assert.match(await demo.locator(".demo-result").innerText(), /09:03.*09:04|09:04.*09:03/);
      } else {
        assert.match(await sample.innerText(), /east entrance|东侧入口|東面入口/);
        const original = await demo.locator("blockquote").innerText();
        await demo.locator("button").last().tap();
        await demo.locator(".field-confirmed").waitFor();
        assert.equal(await demo.locator("blockquote").innerText(), original);
      }
    }
  }
});

test("search landing pages lead to a matching project draft even without scripts", async t => {
  const page = await mobile(t, { width: 390, disabled: true });
  for (const lang of languages) {
    for (const [path, topic, subject] of [
      ["/services/firmware-development", "firmware", /firmware|固件|韌體/i],
      ["/solutions/fleet-monitoring", "fleet-monitoring", /fleet|车队|車隊/i],
    ]) {
      await page.goto(base + (lang || "/"));
      await page.locator(`main a[href="${lang}${path}"]`).first().tap();
      await page.waitForURL(base + lang + path);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator("iframe").count(), 0);
      const target = lang + "/contact?topic=" + topic;
      await page.locator(`main a[href="${target}"]`).first().tap();
      await page.waitForURL(base + target);
      const draft = await readDraft(page.locator(".email-panel"));
      assert.match(draft.subject, subject);
      assert.match(draft.text, /hello@fuyera\.com/);
      if (topic === "fleet-monitoring") assert.match(draft.body, /vehicles|车辆|車輛/);
    }
  }
});
