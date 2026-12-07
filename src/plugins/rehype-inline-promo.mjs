// Puts the compact product card into the article, right before the first h2 (that is,
// after the introduction). CSS shows it only below 1080px, where the right rail is gone.
import { promoFor, promoUrl } from "../data/promos.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function rehypeInlinePromo() {
    return (tree, file) => {
        const fm = file.data?.astro?.frontmatter || {};
        if (fm.promo === false) return;
        const idx = tree.children.findIndex((n) => n.type === "element" && n.tagName === "h2");
        if (idx < 1) return;
        const p = promoFor(fm.product);
        const html =
            `<aside class="promo-inline" aria-label="Product" data-pagefind-ignore data-promo="${esc(p.id)}" data-slot="inline">` +
            `<div class="txt"><span class="eyebrow">Our product</span><strong>${esc(p.inlineTitle)}</strong><span>${esc(p.inlineBody)}</span></div>` +
            `<a class="btn btn-primary" href="${esc(promoUrl(p.url, p.id, "inline"))}">${p.nextSteps ? "Try it" : "Learn more"}</a>` +
            `</aside>`;
        tree.children.splice(idx, 0, { type: "raw", value: html });
    };
}
