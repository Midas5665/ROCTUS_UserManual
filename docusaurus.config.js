export default {
  title: 'Roctus Manual',
  url: 'https://example.com', // TODO: your deploy URL
  baseUrl: '/',
  onBrokenLinks: 'throw',
  markdown: {format: 'detect'}, // .md = plain Markdown, so { } and < need no escaping
  presets: [['classic', {
    docs: {routeBasePath: '/', sidebarPath: './sidebars.js'},
    blog: false,
  }]],
  themeConfig: {navbar: {title: 'Roctus Manual'}},
};
