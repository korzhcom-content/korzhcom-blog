// "/blog" (no trailing slash) — the base every internal link starts with.
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// A page is served from a folder (build.format "directory"), and Netlify redirects its
// address without the slash to the one with it. So page links, canonical links and the
// sitemap all use the slash; files (rss.xml, images) keep their names as they are.
const isFile = (p: string) => /\.[a-z0-9]+$/i.test(p);

// Netlify also redirects a page address with capitals to its lowercase form
// (/blog/Welcome → /blog/welcome/), so page addresses are lowercased too.
export function url(path = "/"): string {
    const p = base + (path.startsWith("/") ? path : "/" + path);
    if (/[?#]/.test(p) || isFile(p)) return p;
    return (p.endsWith("/") ? p : p + "/").toLowerCase();
}

// Absolute URL on korzh.com.
export function absolute(path: string): string {
    if (path.startsWith("http")) return path;
    const site = (import.meta.env.SITE || "https://korzh.com").replace(/\/$/, "");
    return site + (path.startsWith("/") ? path : "/" + path);
}

// The ID a feed entry has always had: the post's URL without the trailing slash, as the
// Docusaurus feeds wrote it. Changing it would show every post as new in feed readers.
export function feedId(path: string): string {
    return absolute(path).replace(/\/$/, "");
}
