// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

const siteUrl = `https://test.korzh.com`

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Blog Korzh.com',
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

  plugins: [
      'docusaurus-plugin-less',
      [
        require.resolve("@cmfcmf/docusaurus-search-local"),
        {
          indexDocs: false,
          indexBlog: true,
          indexPages: false,
          language: "en",
          maxSearchResults: 8,
        }
      ]
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: {
          routeBasePath: '/',
          blogTitle: `Korzh.com Blog`,
          blogDescription: `Korzh.com Blog`,
          postsPerPage: 10,
          blogSidebarTitle: "Recent posts",
          blogSidebarCount: 5,
          showReadingTime: true,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.less'),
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
        title: 'Blog Korzh.com',
        logo: {
          alt: 'My Site Logo',
          src: 'img/korzh_logo.png',
        },
        items: [
          {
            href: `${siteUrl}`,
            label: 'HOME',
            position: 'right',
            target: "_self"
          },
          {
            type: "dropdown",
            label: "EASYQUERY",
            position: "right",
            items: [
              {
                label: "EASYQUERY.NET",
                href: `${siteUrl}/easyquery`
              },
              {
                label: "EASYREPORT STARTER KIT",
                href: `${siteUrl}/easy-report-starter-kit`
              },
              {
                label: "EASYQUERY.JS",
                href: `${siteUrl}/easyjs`
              },
            ]
          },
          {
            href: `${siteUrl}/metroui`,
            label: 'METRO UI',
            position: 'right',
            target: "_self"
          },
          {
            href: `${siteUrl}/localizer`,
            label: 'LOCALIZER',
            position: 'right',
            target: "_self"
          },
          {
            href: `${siteUrl}/blog`,
            label: 'BLOG',
            position: 'right',
            target: "_self"
          },
          {
            href: `${siteUrl}/support`,
            label: 'SUPPORT',
            position: 'right',
            target: "_self"
          },
          {
            type: "dropdown",
            label: "DOCS",
            position: "right",
            items: [
              {
                label: "EASYQUERY API",
                href: `${siteUrl}/easyquery/docs/api-reference`
              },
              {
                label: "EASYQUERY.NET",
                href: `${siteUrl}/easyquery/docs`
              },
              {
                label: "EASYQUERY.JS",
                href: `${siteUrl}/easyquery/javascript/docs`
              },
              {
                label: "EASYREPORT STARTER KIT",
                href: `${siteUrl}/easy-report-starter-kit/docs`
              },
              {
                label: "LOCALIZER",
                href: `${siteUrl}/localizer/docs`
              },
              {
                label: "METRO UI",
                href: `${siteUrl}/metroui/docs`
              }
            ]
          },
          {
            href: `${siteUrl}/login`,
            label: 'SIGNIN',
            position: 'right',
            target: "_self"
          },
          {
            type: 'search',
            position: 'right',
          }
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
            label: "METRO UI",
            href: `${siteUrl}/metroui`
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
            href: "#"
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
