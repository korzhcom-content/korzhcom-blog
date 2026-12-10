import { getCollection, type CollectionEntry } from "astro:content";
import { tagSlug } from "../data/tags";
import { url } from "./url";

export type Post = CollectionEntry<"blog">;

export const PAGE_SIZE = 10;

export async function getPosts(): Promise<Post[]> {
    const all = await getCollection("blog", (p) => !(import.meta.env.PROD && p.data.draft));
    return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postUrl(post: Post): string {
    return url(`/${post.id}`);
}

export function readingMinutes(post: Post): number {
    const words = (post.body || "").replace(/```[\s\S]*?```/g, (m) => m.split(/\s+/).slice(0, 40).join(" ")).split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 230));
}

export function formatDate(d: Date): string {
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

// Posts not written or updated in the last AGE_YEARS years get a note that details may have
// changed. Counted at build time; a post's own `note` replaces it, `updated` resets the clock.
export const AGE_YEARS = 3;
export function ageNotice(post: Post, now = new Date()): string | undefined {
    const d = post.data;
    if (d.note) return d.note;
    const last = d.updated || d.date;
    const limit = new Date(now);
    limit.setUTCFullYear(limit.getUTCFullYear() - AGE_YEARS);
    if (last >= limit) return undefined;
    const when = last.toLocaleDateString("en-US", { year: "numeric", month: "long", timeZone: "UTC" });
    return `This article is from ${when}. Versions, APIs and screenshots may have changed since.`;
}

export function isoDate(d: Date): string {
    return d.toISOString().slice(0, 10);
}

export function allTags(posts: Post[]): Map<string, { tag: string; posts: Post[] }> {
    const map = new Map<string, { tag: string; posts: Post[] }>();
    for (const p of posts) {
        for (const t of p.data.tags) {
            const s = tagSlug(t);
            if (!map.has(s)) map.set(s, { tag: t, posts: [] });
            map.get(s)!.posts.push(p);
        }
    }
    return map;
}

export function related(post: Post, posts: Post[], count = 3): Post[] {
    const mine = new Set(post.data.tags.map(tagSlug));
    return posts
        .filter((p) => p.id !== post.id)
        .map((p) => ({ p, score: p.data.tags.filter((t) => mine.has(tagSlug(t))).length }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score || b.p.data.date.valueOf() - a.p.data.date.valueOf())
        .slice(0, count)
        .map((x) => x.p);
}

export function pageCount(total: number): number {
    return Math.max(1, Math.ceil(total / PAGE_SIZE));
}
