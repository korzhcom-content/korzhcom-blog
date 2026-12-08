// Fails if a URL the blog has ever published is missing from the build.
// scripts/expected-urls.txt holds paths under /blog: the Docusaurus sitemap as it was on
// 2026-12-07 plus the feeds. Add a line when a URL must stay; never remove one without
// adding a redirect for it to korzhcom-website/source/_redirects.
// Also checks that every URL in the new dist/sitemap.xml exists, and that no file or folder
// name in dist/ starts with _ . # or ~: the website is built by Jekyll, which leaves those out
// (that is how /blog/_astro/ went missing on 2026-12-08). Run after `npm run build`.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
// Netlify matches page paths without regard to case (/blog/welcome/ serves the Welcome
// folder), so the check does too, also on a case-sensitive file system such as CI's.
const resolve = (rel) => {
    let dir = dist;
    for (const seg of rel.split("/").filter(Boolean)) {
        if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return null;
        const hit = fs.readdirSync(dir).find((n) => n === seg) ?? fs.readdirSync(dir).find((n) => n.toLowerCase() === seg.toLowerCase());
        if (!hit) return null;
        dir = path.join(dir, hit);
    }
    return dir;
};
const exists = (p) => {
    const found = resolve(decodeURI(p));
    if (!found) return false;
    return fs.statSync(found).isFile() || fs.existsSync(path.join(found, "index.html"));
};

const expected = fs.readFileSync("scripts/expected-urls.txt", "utf8").split(/\r?\n/).filter(Boolean);
const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
const listed = [...sitemap.matchAll(/<loc>https:\/\/korzh\.com\/blog([^<]*)<\/loc>/g)].map((m) => m[1] || "/");

let missing = 0;
const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        if (/^[_.#~]/.test(e.name)) {
            console.error(`Jekyll would drop: /blog/${path.relative(dist, full).replaceAll("\\", "/")}`);
            missing++;
        }
        if (e.isDirectory()) walk(full);
    }
};
walk(dist);
for (const p of expected) if (!exists(p)) { console.error(`missing (old URL): /blog${p}`); missing++; }
for (const p of listed) if (!exists(p)) { console.error(`missing (in sitemap.xml): /blog${p}`); missing++; }
const extra = listed.filter((p) => !expected.includes(p) && !expected.includes(p.replace(/\/$/, "")));
console.log(`${expected.length} old URLs checked, ${listed.length} sitemap URLs checked, ${missing} missing.`);
if (extra.length) console.log(`New URLs in the sitemap (fine, for information): ${extra.join(", ")}`);
process.exit(missing ? 1 : 0);
