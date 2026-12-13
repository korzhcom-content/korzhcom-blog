// Lays the build out for the blog's own Netlify site: dist/ goes to site/blog/, so the site serves
// the same paths as korzh.com/blog, which proxies to it (korzhcom-website/source/_redirects).
// The 404 page is also copied to site/404.html, where Netlify looks for it.
// Run after `npm run build`; netlify.toml does both.
import fs from "node:fs";

fs.rmSync("site", { recursive: true, force: true });
fs.cpSync("dist", "site/blog", { recursive: true });
fs.copyFileSync("dist/404.html", "site/404.html");
console.log("site/ is ready: site/blog/ and site/404.html");

// Keep branch deploys (dev--korzh-blog.netlify.app) out of search results: Netlify marks deploy previews
// noindex by itself, but not branch deploys. Production must never get this header: korzh.com/blog is
// proxied from it, and the header would go through to korzh.com.
if (process.env.CONTEXT === "branch-deploy") {
    fs.writeFileSync("site/_headers", "/*\n  X-Robots-Tag: noindex\n");
    console.log("site/_headers: noindex (branch deploy)");
}
