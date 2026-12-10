import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";

// One post = src/content/blog/<yyyy-mm-dd>-<name>/index.md with its images next to it.
// The frontmatter `slug` becomes the URL (/blog/<slug>); without one, the folder name.
const blog = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            // Shown on cards, as the lead under the title, and in search / social previews.
            description: z.string().min(20),
            date: z.coerce.date(),
            updated: z.coerce.date().optional(),
            // A note shown above the article, in place of the automatic one for old posts
            // (see ageNotice in src/lib/posts.ts), e.g. a link to the post that replaces this one.
            note: z.string().optional(),
            slug: z.string().optional(),
            authors: z.array(z.string()).default(["korzh"]),
            tags: z.array(z.string()).default([]),
            image: image().optional(),
            imageAlt: z.string().default(""),
            // Which product the promos on this post are about. Without it, the default promo.
            product: z.enum(["easyquery", "localizer"]).optional(),
            draft: z.boolean().default(false),
        }),
});

const authors = defineCollection({
    loader: file("src/content/authors.yml"),
    schema: z.object({
        name: z.string(),
        title: z.string(),
        url: z.string().url(),
        image_url: z.string().url(),
    }),
});

export const collections = { blog, authors };
