export default {
  title: 'ROCTUS User Manual',
  tagline: 'Unrestricted timetabling for the overlooked',
  favicon: 'img/favicon.ico',
  url: 'https://Midas5665.github.io',
  baseUrl: '/ROCTUS_UserManual/',
  onBrokenLinks: 'throw',
  markdown: {format: 'detect'}, // .md = plain Markdown, so { } and < need no escaping
  presets: [['classic', {
    docs: {
      routeBasePath: '/',
      sidebarPath: './sidebars.js',
      editUrl: 'https://github.com/Midas5665/ROCTUS_UserManual/edit/main/',
      showLastUpdateTime: false,
    },
    blog: false,
    theme: {customCss: './src/css/custom.css'},
  }]],
  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'ROCTUS Manual',
      logo: {
        alt: 'ROCTUS compact logo',
        src: 'img/roctus-compact-dark-green.svg',
        srcDark: 'img/roctus-compact-dark-green.svg',
      },
      items: [
        {to: '/getting-started', label: 'Getting started', position: 'left'},
        {type: 'docSidebar', sidebarId: 'manual', label: 'Manual', position: 'left'},
        {to: '/settings', label: 'Settings', position: 'left'},
        {to: '/command-palette', label: 'Command palette', position: 'left'},
      ],
    },
    // Right-hand "On this page" table of contents on every manual page.
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  },
};
