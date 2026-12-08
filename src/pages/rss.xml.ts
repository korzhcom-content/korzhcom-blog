import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, postUrl } from "../lib/posts";
import { tagLabel } from "../data/tags";
import { base, feedId } from "../lib/url";

export async function GET(context: APIContext) {
    const posts = await getPosts();
    return rss({
        title: "Korzh.com Blog",
        description: "Practical articles on .NET, ASP.NET Core and data in web apps, and on the tools we build for them.",
        site: context.site!,
        items: posts.map((p) => ({
            title: p.data.title,
            description: p.data.description,
            pubDate: p.data.date,
            // The link is also the item's guid: keep the form it has always had, or feed
            // readers would show every post as new.
            link: feedId(`${base}/${p.id}`),
            categories: p.data.tags.map(tagLabel),
        })),
        customData: "<language>en</language>",
    });
}
