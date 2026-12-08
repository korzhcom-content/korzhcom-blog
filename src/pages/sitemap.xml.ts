// /blog/sitemap.xml with the same set of pages the Docusaurus blog listed: the posts, the
// list and tag pages with their extra pages, archive, authors. Each with its trailing slash,
// the address Netlify serves the page at (without it, Netlify answers with a redirect).
import { allTags, getPosts, pageCount } from "../lib/posts";
import { absolute, url } from "../lib/url";

export async function GET() {
    const posts = await getPosts();
    const locs: { loc: string; lastmod?: Date }[] = [];
    locs.push({ loc: absolute(url("/")), lastmod: posts[0]?.data.date });
    for (let n = 2; n <= pageCount(posts.length); n++) locs.push({ loc: absolute(url(`/page/${n}`)) });
    for (const p of posts) locs.push({ loc: absolute(url(`/${p.id}`)), lastmod: p.data.updated || p.data.date });
    locs.push({ loc: absolute(url("/tags")) });
    for (const [slug, t] of allTags(posts)) {
        locs.push({ loc: absolute(url(`/tags/${slug}`)) });
        for (let n = 2; n <= pageCount(t.posts.length); n++) locs.push({ loc: absolute(url(`/tags/${slug}/page/${n}`)) });
    }
    locs.push({ loc: absolute(url("/archive")) }, { loc: absolute(url("/authors")) });
    locs.sort((a, b) => a.loc.localeCompare(b.loc));

    const body = locs
        .map((l) => `<url><loc>${l.loc}</loc>${l.lastmod ? `<lastmod>${l.lastmod.toISOString().slice(0, 10)}</lastmod>` : ""}</url>`)
        .join("");
    const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`;
    return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
