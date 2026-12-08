// "/blog" (no trailing slash) — the base every internal link starts with.
export const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function url(path = "/"): string {
    return base + (path.startsWith("/") ? path : "/" + path);
}

// Absolute URL on korzh.com, without a trailing slash (matches the URLs the blog has
// always had in its sitemap and canonical links).
export function absolute(path: string): string {
    const site = (import.meta.env.SITE || "https://korzh.com").replace(/\/$/, "");
    const p = path.startsWith("http") ? path : site + (path.startsWith("/") ? path : "/" + path);
    return p.length > site.length + 1 ? p.replace(/\/$/, "") : p;
}
