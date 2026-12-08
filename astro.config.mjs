// @ts-check
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import { rehypeHeadingAnchors } from "./src/plugins/rehype-heading-anchors.mjs";
import { rehypeInlinePromo } from "./src/plugins/rehype-inline-promo.mjs";

// The blog is served at korzh.com/blog. The build output (dist/) is copied into the
// website's source/blog by .github/workflows/build-and-deploy.yml.
export default defineConfig({
    site: "https://korzh.com",
    base: "/blog",
    trailingSlash: "ignore",
    // The website is a Jekyll site, and Jekyll leaves out every file or folder whose name
    // starts with "_". So the assets go to /blog/assets/ (not Astro's default /_astro/), and
    // no bundled file name may start with "_" (the [slug].astro page's CSS would be "_slug_").
    build: { format: "directory", assets: "assets" },
    vite: {
        build: {
            rollupOptions: {
                output: {
                    assetFileNames: (info) =>
                        `assets/${(info.names?.[0] ?? "asset").replace(/\.[^.]+$/, "").replace(/^[_.#~]+/, "") || "asset"}.[hash][extname]`,
                    chunkFileNames: (info) => `assets/${info.name.replace(/^[_.#~]+/, "") || "chunk"}.[hash].js`,
                    entryFileNames: (info) => `assets/${info.name.replace(/^[_.#~]+/, "") || "entry"}.[hash].js`,
                },
            },
        },
    },
    image: {
        // The animated GIF in the EasyData post counts every frame's pixels and goes over
        // sharp's default limit. Sharp keeps the animation (GIF → animated WebP).
        service: { entrypoint: "astro/assets/services/sharp", config: { limitInputPixels: false } },
    },
    integrations: [
        expressiveCode({
            // One dark code theme in both site themes, as in the design.
            themes: ["github-dark-default"],
            useDarkModeMediaQuery: false,
            styleOverrides: {
                borderRadius: "8px",
                codeFontFamily: 'ui-monospace, "Cascadia Code", "SF Mono", Consolas, "Liberation Mono", monospace',
                codeFontSize: "14.5px",
                codeLineHeight: "1.65",
                uiFontFamily: '-apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, Ubuntu, "Helvetica Neue", sans-serif',
                frames: { shadowColor: "transparent" },
            },
        }),
    ],
    markdown: {
        rehypePlugins: [rehypeHeadingAnchors, rehypeInlinePromo],
    },
});
