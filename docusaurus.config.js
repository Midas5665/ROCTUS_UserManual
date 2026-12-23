export default {
  title: 'Roctus Manual',
  url: 'https://Midas5665.github.io', 
  baseUrl: '/ROCTUS_UserManual/',
  onBrokenLinks: 'throw',
  markdown: {format: 'detect'}, // .md = plain Markdown, so { } and < need no escaping
  presets: [['classic', {
    docs: {routeBasePath: '/', sidebarPath: './sidebars.js', editUrl: 'https://github.com/Midas5665/ROCTUS_UserManual/edit/main/site/'},
    blog: false,
  }]],
  themeConfig: {navbar: {title: 'Roctus Manual'}},
};
