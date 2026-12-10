// Page behaviour: theme toggle, search (Pagefind), mobile menu, TOC scroll-spy,
// reading progress, and the analytics events for promos and search.

type DL = Record<string, unknown>;
const w = window as unknown as { dataLayer?: DL[] };
// GTM keeps every key pushed to the dataLayer until it is overwritten, so each
// push clears the fields of the other events; otherwise a cta_click would still
// carry the promo_id of an earlier promo_click.
const FIELDS = ["promo_id", "promo_slot", "search_term", "search_results", "link_url", "cta_id"];
function track(event: string, data: DL) {
    const cleared: DL = Object.fromEntries(FIELDS.map((k) => [k, undefined]));
    (w.dataLayer = w.dataLayer || []).push({ event, ...cleared, ...data });
}

const root = document.documentElement;
const base = import.meta.env.BASE_URL.replace(/\/$/, "");

// ---- Theme (the initial value is set inline in <head> to avoid a flash)
function isDark(): boolean {
    const t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const next = isDark() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
            localStorage.setItem("kb-theme", next);
        } catch {
            /* storage unavailable */
        }
    });
});

// ---- Mobile menu
const menu = document.querySelector<HTMLElement>(".mobile-menu");
const menuBtn = document.querySelector<HTMLElement>(".menu-btn");
if (menu && menuBtn) {
    menuBtn.addEventListener("click", () => {
        const open = menu.hasAttribute("open");
        if (open) menu.removeAttribute("open");
        else menu.setAttribute("open", "");
        menuBtn.setAttribute("aria-expanded", String(!open));
    });
}

// ---- Search
interface PFResult {
    url: string;
    excerpt: string;
    meta: { title?: string };
}
interface Pagefind {
    options(o: Record<string, unknown>): Promise<void>;
    debouncedSearch(q: string, o?: unknown, ms?: number): Promise<{ results: { data(): Promise<PFResult> }[] } | null>;
}
let pagefind: Pagefind | null = null;
let pagefindFailed = false;
async function loadPagefind(): Promise<Pagefind | null> {
    if (pagefind || pagefindFailed) return pagefind;
    try {
        const path = `${base}/pagefind/pagefind.js`;
        pagefind = (await import(/* @vite-ignore */ path)) as Pagefind;
        await pagefind.options({ baseUrl: `${base}/` });
    } catch {
        pagefindFailed = true;
    }
    return pagefind;
}

const dlg = document.getElementById("search") as HTMLDialogElement | null;
const input = dlg?.querySelector<HTMLInputElement>("input");
const list = dlg?.querySelector<HTMLUListElement>(".sd-results");
let selected = -1;
let lastQuery = "";

// A search is reported once per query, when the visitor pauses typing (1.5 s), opens a result
// or closes the dialog; queries with no results are reported too: they show what to write next.
let lastCount = 0;
let reported = "";
let settleTimer = 0;
function reportSearch() {
    clearTimeout(settleTimer);
    const q = lastQuery.trim();
    if (q.length < 2 || q === reported) return;
    reported = q;
    track("search", { search_term: q, search_results: lastCount });
}

function escapeHtml(s: string) {
    return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
}
function renderMessage(text: string) {
    if (list) list.innerHTML = `<li class="sd-msg">${escapeHtml(text)}</li>`;
    selected = -1;
}
function select(i: number) {
    const links = list ? Array.from(list.querySelectorAll<HTMLAnchorElement>("a")) : [];
    if (!links.length) return;
    selected = (i + links.length) % links.length;
    links.forEach((a, j) => a.classList.toggle("sel", j === selected));
    links[selected].scrollIntoView({ block: "nearest" });
}

async function runSearch(q: string) {
    lastQuery = q;
    if (!list) return;
    clearTimeout(settleTimer);
    if (!q.trim()) {
        renderMessage("Type to search the blog.");
        return;
    }
    const pf = await loadPagefind();
    if (!pf) {
        renderMessage("Search is available on the built site.");
        return;
    }
    const res = await pf.debouncedSearch(q, {}, 200);
    if (res === null || q !== lastQuery) return; // superseded by a newer query
    lastCount = res.results.length;
    settleTimer = window.setTimeout(reportSearch, 1500);
    if (!res.results.length) {
        list.innerHTML = `<li class="sd-msg">Nothing found for “${escapeHtml(q)}”. Try the <a href="https://korzh.com/easyquery/docs">EasyQuery documentation</a>.</li>`;
        selected = -1;
        return;
    }
    const items = await Promise.all(res.results.slice(0, 8).map((r) => r.data()));
    if (q !== lastQuery) return;
    list.innerHTML = items
        .map((d) => `<li><a href="${escapeHtml(d.url)}"><strong>${escapeHtml(d.meta.title || d.url)}</strong><p>${d.excerpt}</p></a></li>`)
        .join("");
    select(0);
}

function openSearch() {
    if (!dlg) return;
    dlg.showModal();
    input?.focus();
    input?.select();
    if (!input?.value) renderMessage("Type to search the blog.");
    void loadPagefind();
}
document.querySelectorAll<HTMLElement>("[data-search-open]").forEach((el) => {
    el.addEventListener("click", openSearch);
    el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && el.tagName !== "BUTTON") openSearch();
    });
});
document.addEventListener("keydown", (e) => {
    const typing = /input|textarea|select/i.test((document.activeElement as HTMLElement)?.tagName || "");
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openSearch();
    }
});
dlg?.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
});
dlg?.addEventListener("close", reportSearch);
input?.addEventListener("input", () => void runSearch(input.value));
input?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
        e.preventDefault();
        select(selected + 1);
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        select(selected - 1);
    } else if (e.key === "Escape") {
        // A search input clears itself on the first Esc; close the dialog at once instead.
        e.preventDefault();
        dlg?.close();
    } else if (e.key === "Enter") {
        const a = list?.querySelectorAll<HTMLAnchorElement>("a")[selected];
        if (a) {
            e.preventDefault();
            a.click();
        }
    }
});
list?.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (a && lastQuery) {
        reportSearch();
        track("search_result_click", { search_term: lastQuery.trim(), link_url: a.getAttribute("href") });
    }
});

// ---- Calls to action outside the promos (the header's "Try EasyQuery")
document.querySelectorAll<HTMLAnchorElement>("a[data-cta]").forEach((a) => {
    a.addEventListener("click", () => track("cta_click", { cta_id: a.dataset.cta, link_url: a.href }));
});

// ---- Promo tracking
const promos = document.querySelectorAll<HTMLElement>("[data-promo]");
if ("IntersectionObserver" in window && promos.length) {
    const seen = new Set<Element>();
    const timers = new Map<Element, number>();
    const io = new IntersectionObserver(
        (entries) => {
            for (const en of entries) {
                const el = en.target as HTMLElement;
                if (en.isIntersecting && !seen.has(el)) {
                    timers.set(
                        el,
                        window.setTimeout(() => {
                            seen.add(el);
                            track("promo_view", { promo_id: el.dataset.promo, promo_slot: el.dataset.slot });
                            io.unobserve(el);
                        }, 1000),
                    );
                } else if (!en.isIntersecting && timers.has(el)) {
                    clearTimeout(timers.get(el));
                    timers.delete(el);
                }
            }
        },
        { threshold: 0.5 },
    );
    promos.forEach((el) => {
        if (el.offsetParent !== null) io.observe(el); // skip the ones hidden at this width
    });
}
promos.forEach((el) => {
    el.addEventListener("click", (e) => {
        if ((e.target as HTMLElement).closest("a")) track("promo_click", { promo_id: el.dataset.promo, promo_slot: el.dataset.slot });
    });
});

// ---- TOC scroll-spy and reading progress (post pages)
const article = document.querySelector<HTMLElement>("main article");
const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".rail .toc a"));
const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter((h): h is HTMLElement => !!h);
const bar = document.querySelector<HTMLElement>(".progress");
function onScroll() {
    if (heads.length) {
        let current = heads[0];
        for (const h of heads) if (h.getBoundingClientRect().top < 120) current = h;
        links.forEach((a) => a.classList.toggle("active", a.hash === "#" + encodeURIComponent(current.id) || a.hash === "#" + current.id));
    }
    if (bar && article) {
        const r = article.getBoundingClientRect();
        const total = r.height - window.innerHeight + 200;
        const done = Math.min(1, Math.max(0, (200 - r.top) / Math.max(1, total)));
        bar.style.width = (done * 100).toFixed(1) + "%";
    }
}
if (article) {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}
