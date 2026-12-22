// Only the public home and contact routes can select a prerendered variant.
// Never incorporate the raw query (including marketing parameters) into an asset path.
export const selectionDirectory = "/_selections/";

export function selectionAsset({ pathname, searchParams }) {
  const prefix = pathname.match(/^\/(zh-hans|zh-hant)(?=\/|$)/)?.[1];
  const page = prefix ? pathname.slice(prefix.length + 1) || "/" : pathname;
  if (page !== "/" && page !== "/contact") return;
  const key = page === "/contact" ? "topic" : "example";
  const id = searchParams.get(key);
  if (!id || !/^[a-z][a-z-]{0,48}$/.test(id)) return;
  return selectionDirectory + (prefix || "en") + "/" + key + "/" + id;
}

// The language menu works before hydration, including when someone opened a
// tagged campaign link. Only forward known attribution fields, never an entire
// untrusted query. URLSearchParams encodes quotes and markup.
export function attribution(url) {
  const query = new URLSearchParams();
  for (const key of ["ref", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const value = url.searchParams.get(key);
    if (value && value.length <= 256) query.set(key, value);
  }
  return query.toString().replaceAll("&", "&amp;");
}

export function withAttribution(html, query) {
  // The hydration snapshot and language links must agree. Leave canonicals,
  // visible enquiry links, mail drafts and structured data untouched.
  return html.replace(/data-selection="[^"]+(?=")|href="[^"]+\?(?:topic|example)=[a-z-]+(?=(?:#hardware-enquiries)?" hrefLang=)/g,
    match => match + "&amp;" + query);
}
