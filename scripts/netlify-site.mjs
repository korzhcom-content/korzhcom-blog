// Lays the build out for the blog's own Netlify site: dist/ goes to site/blog/, so the site serves
// the same paths as korzh.com/blog, which proxies to it (korzhcom-website/source/_redirects).
// The 404 page is also copied to site/404.html, where Netlify looks for it.
// Run after `npm run build`; netlify.toml does both.
import fs from "node:fs";

fs.rmSync("site", { recursive: true, force: true });
fs.cpSync("dist", "site/blog", { recursive: true });
fs.copyFileSync("dist/404.html", "site/404.html");
console.log("site/ is ready: site/blog/ and site/404.html");
