// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

const siteUrl = `https://korzh.com`

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: "Korzh's Blog",
    tagline: 'Welcome to our Blog',
    favicon: 'img/favicon.ico',

    // Set the production url of your site here
    url: siteUrl,
    // Set the /<baseUrl>/ pathname under which your site is served
    // For GitHub pages deployment, it is often '/<projectName>/'
    baseUrl: '/blog',

    // GitHub pages deployment config.
    // If you aren't using GitHub pages, you don't need these.
    organizationName: 'korzh.com', // Usually your GitHub org/user name.
    projectName: 'korzh-blog', // Usually your repo name.

    onBrokenLinks: 'warn',
    onBrokenMarkdownLinks: 'warn',

    // Even if you don't use internalization, you can use this field to set useful
    // metadata like html lang. For example, if your site is Chinese, you may want
    // to replace "en" with "zh-Hans".
    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },

    // Search is hidden until the move to Astro brings Pagefind: the local search
    // plugin requested an index the build never produced (404), so the box never
    // returned results.
    plugins: [
        'docusaurus-plugin-less',
    ],

    presets: [
        [
            'classic',
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: false,
                blog: {
                    routeBasePath: '/',
                    blogTitle: `Korzh's Blog`,
                    blogDescription: `Korzh's Blog`,
                    postsPerPage: 10,
                    blogSidebarTitle: "All Posts",
                    blogSidebarCount: 'ALL',
                    showReadingTime: true,
                },
                theme: {
                    customCss: require.resolve('./src/css/custom.less'),
                },
                // The same Google Tag Manager container as korzh.com (it carries GA4).
                // Docusaurus adds it to production builds only.
                googleTagManager: {
                    containerId: 'GTM-KWL8N67',
                },
            }),
        ],
    ],

    themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            // Replace with your project's social card
            image: 'img/korzh-docs-social-card.jpg',
            navbar: {
                title: 'Korzh\'s Blog',
                logo: {
                    alt: "Korzh\'s Blog logo",
                    src: 'img/korzh_logo.png',
                },
                items: [
                    {
                        href: `${siteUrl}`,
                        label: 'Back to Korzh.com',
                        position: 'right',
                        target: "_self"
                    },
                ],
            },
            footer: {
                style: 'dark',
                links: [
                    {
                        label: "HOME",
                        href: `${siteUrl}`
                    },
                    {
                        label: "EASYQUERY",
                        href: `${siteUrl}/easyquery`
                    },
                    {
                        label: "LOCALIZER",
                        href: `${siteUrl}/localizer`
                    },
                    {
                        label: "BLOG",
                        href: `${siteUrl}/blog`
                    },
                    {
                        label: "SUPPORT",
                        href: `${siteUrl}/support`
                    },
                    {
                        label: "RESELLER FAQ",
                        href: `${siteUrl}/resellers`
                    },
                    {
                        label: "YOUR ACCOUNT",
                        href: `${siteUrl}/account`
                    },
                    {
                        label: "PRIVACY",
                        href: `${siteUrl}/privacy`
                    },
                    {
                        label: "TERMS OF USE",
                        href: `${siteUrl}/terms`
                    },
                    {
                        label: "LICENSE",
                        href: `${siteUrl}/license`
                    },
                ],
                copyright: `Copyright © 1998-${new Date().getFullYear()} Korzh.com.`,
            },
            prism: {
                theme: lightCodeTheme,
                darkTheme: darkCodeTheme,
            },
        }),
};

module.exports = config;
