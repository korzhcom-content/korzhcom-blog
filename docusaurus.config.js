// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Blog Korzh.com',
  tagline: 'Welcome to our Blog',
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
            href: '/',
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
                href: "/easyquery"
              },
              {
                label: "EASYREPORT STARTER KIT",
                href: "/easy-report-starter-kit"
              },
              {
                label: "EASYQUERY.JS",
                href: "/easyjs"
              },
            ]
          },
          {
            href: '/metroui',
            label: 'METRO UI',
            position: 'right',
            target: "_self"
          },
          {
            href: '/localizer',
            label: 'LOCALIZER',
            position: 'right',
            target: "_self"
          },
          {
            href: '/blog',
            label: 'BLOG',
            position: 'right',
            target: "_self"
          },
          {
            href: '/support',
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
                href: "/easyquery/docs/api-reference"
              },
              {
                label: "EASYQUERY.NET",
                href: "/easyquery/docs"
              },
              {
                label: "EASYQUERY.JS",
                href: "/easyquery/javascript/docs"
              },
              {
                label: "EASYREPORT STARTER KIT",
                href: "/easy-report-starter-kit/docs"
              },
              {
                label: "LOCALIZER",
                href: "/localizer/docs"
              },
              {
                label: "METRO UI",
                href: "/metroui/docs"
              }
            ]
          },
          {
            href: '/login',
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
            href: "/"
          },
          {
            label: "EASYQUERY",
            href: "/easyquery"
          },
          {
            label: "METRO UI",
            href: "/metroui"
          },
          {
            label: "LOCALIZER",
            href: "/localizer"
          },
          {
            label: "BLOG",
            href: "/blog"
          },
          {
            label: "SUPPORT",
            href: "/support"
          },
          {
            label: "RESELLER FAQ",
            href: "/resellers"
          },
          {
            label: "YOUR ACCOUNT",
            href: "#"
          },
          {
            label: "PRIVACY",
            href: "/privacy"
          },
          {
            label: "TERMS OF USE",
            href: "/terms"
          },
          {
            label: "LICENSE",
            href: "/license"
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
