import { attribution, selectionAsset, selectionDirectory, withAttribution } from "./selection.mjs";

// Keep the original URL. The browser hydrates from the same HTML it can use
// without scripts, with no database, redirects or per-request rendering.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith(selectionDirectory)) {
      return new Response(null, { status: 404, headers: { "X-Robots-Tag": "noindex" } });
    }
    const asset = selectionAsset(url);
    if (asset && (request.method === "GET" || request.method === "HEAD")) {
      const response = await env.ASSETS.fetch(new Request(new URL(asset, url), request));
      const query = attribution(url);
      if (query && response.status === 200) {
        const headers = new Headers(response.headers);
        for (const field of ["Content-Length", "Content-Encoding", "ETag", "Last-Modified"]) headers.delete(field);
        headers.set("Cache-Control", "private, no-store");
        const body = request.method === "HEAD" ? null : withAttribution(await response.text(), query);
        return new Response(body, { headers });
      }
      if (response.status !== 404) return response;
    }
    return env.ASSETS.fetch(request);
  },
};
