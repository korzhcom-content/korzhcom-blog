// Atom feed at the URL the Docusaurus blog had (/blog/atom.xml), for existing subscribers.
import { getCollection } from "astro:content";
import { getPosts, postUrl } from "../lib/posts";
import { absolute, base, feedId, url } from "../lib/url";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
    const posts = await getPosts();
    const authors = new Map((await getCollection("authors")).map((a) => [a.id, a.data.name]));
    const updated = posts.reduce((m, p) => Math.max(m, (p.data.updated || p.data.date).valueOf()), 0);
    const entries = posts
        .map((p) => {
            const link = absolute(postUrl(p));
            const id = feedId(`${base}/${p.id}`); // unchanged since Docusaurus, so readers see no "new" posts
            const names = p.data.authors.map((a) => `<author><name>${esc(authors.get(a) || a)}</name></author>`).join("");
            return `<entry><title>${esc(p.data.title)}</title><id>${id}</id><link href="${link}"/><updated>${(p.data.updated || p.data.date).toISOString()}</updated><published>${p.data.date.toISOString()}</published><summary>${esc(p.data.description)}</summary>${names}</entry>`;
        })
        .join("\n");
    const self = absolute(url("/atom.xml"));
    const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<id>${feedId(url("/"))}</id>
<title>Korzh.com Blog</title>
<updated>${new Date(updated).toISOString()}</updated>
<link rel="alternate" href="${absolute(url("/"))}"/>
<link rel="self" href="${self}"/>
<subtitle>Practical articles on .NET, ASP.NET Core and data in web apps, and on the tools we build for them.</subtitle>
${entries}
</feed>
`;
    return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}
