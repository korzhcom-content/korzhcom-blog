// Product promos. Plain JS so the rehype plugin (inline promo in the article) and the
// Astro components read the same data. Every link gets UTM tags from promoUrl().
//
// Slots: "rail" (desktop right column), "inline" (after the introduction, below 1080px),
// "next-steps" (end of the article), "list" (wide card on the list pages).

export const defaultProduct = "easyquery";

export const promos = {
    easyquery: {
        id: "eq-try",
        product: "EasyQuery",
        mark: "EQ",
        headline: "Let users build their own queries, inside your app",
        body: "Visual query builder for ASP.NET Core on your own DbContext and permissions.",
        inlineTitle: "EasyQuery: a visual query builder for .NET",
        inlineBody: "Free trial key on first run. Live demos, no sign-up.",
        image: "promo-easyquery.png",
        cta: "Start a free trial",
        url: "https://korzh.com/easyquery",
        secondary: { label: "or see the live demo", url: "https://demo.korzh.com/advanced-search" },
        nextSteps: {
            title: "Try EasyQuery on your own data",
            body: "EasyQuery lets your users build their own queries and reports in your .NET app. Pick the way to try it:",
            items: [
                { title: "See it live", text: "Demos on a sample database, no sign-up.", url: "https://demo.korzh.com/advanced-search" },
                { title: "Run a sample", text: "One sample repository per platform, on GitHub.", url: "https://github.com/easyquery" },
                { title: "Start a free trial", text: "A trial key on the first run of your app.", url: "https://korzh.com/easyquery", primary: true },
            ],
        },
    },
    localizer: {
        id: "loc-intro",
        product: "Localizer",
        mark: "L",
        headline: "Make your Delphi app multilingual",
        body: "Wizards and components for Delphi and C++Builder: translate forms, resource strings and VCL messages, and add languages without recompiling.",
        inlineTitle: "Localizer: a localization toolkit for Delphi",
        inlineBody: "Delphi and C++Builder, from version 6 to the latest.",
        cta: "Learn about Localizer",
        url: "https://korzh.com/localizer",
        secondary: { label: "or read the docs", url: "https://korzh.com/localizer/docs" },
        nextSteps: null,
    },
    ersk: {
        id: "ersk-start",
        product: "EasyReport Starter Kit",
        mark: "ER",
        headline: "Start your reporting app from a ready solution",
        body: "An ASP.NET Core solution template with report management, charts and pivot tables, user roles and scheduled reports. The Community edition is free.",
        inlineTitle: "EasyReport Starter Kit: ad-hoc reporting for ASP.NET Core",
        inlineBody: "A solution template built on EasyQuery. Live demo, free Community edition.",
        cta: "Learn about ERSK",
        url: "https://korzh.com/easy-report-starter-kit",
        secondary: { label: "or see the live demo", url: "https://easy.report" },
        nextSteps: null,
    },
};

// The wide card on the list pages: one of these, picked at random on each page view by a small
// inline script in BlogList.astro (all are in the HTML; the others stay hidden, so they send no
// promo_view). Without JavaScript the first one shows.
export const listPromos = ["easyquery", "ersk", "localizer"];

export function promoFor(product) {
    return promos[product] || promos[defaultProduct];
}

export function promoUrl(url, promoId, slot) {
    const u = new URL(url);
    u.searchParams.set("utm_source", "blog");
    u.searchParams.set("utm_medium", "promo");
    u.searchParams.set("utm_campaign", promoId);
    u.searchParams.set("utm_content", slot);
    return u.toString();
}
