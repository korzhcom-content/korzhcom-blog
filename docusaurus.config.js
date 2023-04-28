// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Blog Korzh.com',
  tagline: 'Dinosaurs are cool',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://test.korzh.com',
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
      'docusaurus-plugin-less'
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
            href: 'https://test.korzh.com',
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
                href: "https://test.korzh.com/easyquery"
              },
              {
                label: "EASYREPORT STARTER KIT",
                href: "https://test.korzh.com/easy-report-starter-kit"
              },
              {
                label: "EASYQUERY.JS",
                href: "https://test.korzh.com/easyjs"
              },
            ]
          },
          {
            href: 'https://test.korzh.com/metroui',
            label: 'METRO UI',
            position: 'right',
            target: "_self"
          },
          {
            href: 'https://test.korzh.com/localizer',
            label: 'LOCALIZER',
            position: 'right',
            target: "_self"
          },
          {
            href: 'https://test.korzh.com/blog',
            label: 'BLOG',
            position: 'right',
            target: "_self"
          },
          {
            href: 'https://test.korzh.com/support',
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
                href: "https://test.korzh.com/easyquery/docs/api-reference"
              },
              {
                label: "EASYQUERY.NET",
                href: "https://test.korzh.com/easyquery/docs"
              },
              {
                label: "EASYQUERY.JS",
                href: "https://test.korzh.com/easyquery/javascript/docs"
              },
              {
                label: "EASYREPORT STARTER KIT",
                href: "https://test.korzh.com/easy-report-starter-kit/docs"
              },
              {
                label: "LOCALIZER",
                href: "https://test.korzh.com/localizer/docs"
              },
              {
                label: "METRO UI",
                href: "https://test.korzh.com/metroui/docs"
              }
            ]
          },
          {
            href: 'https://test.korzh.com/login',
            label: 'SIGNIN',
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
            href: "#"
          },
          {
            label: "EASYQUERY.NET",
            href: "#"
          },
          {
            label: "METRO UI",
            href: "#"
          },
          {
            label: "LOCALIZER",
            href: "#"
          },
          {
            label: "BLOG",
            href: "#"
          },
          {
            label: "SUPPORT",
            href: "#"
          },
          {
            label: "RESELLER FAQ",
            href: "#"
          },
          {
            label: "YOUR ACCOUNT",
            href: "#"
          },
          {
            label: "PRIVACY",
            href: "#"
          },
          {
            label: "TERMS OF USE",
            href: "#"
          },
          {
            label: "LICENSE",
            href: "#"
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Korzh.com.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
