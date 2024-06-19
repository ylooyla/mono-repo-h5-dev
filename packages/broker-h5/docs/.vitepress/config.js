export default {
  title: 'broker-h5',
  description: 'resource library of usmart h5',
  logo: 'https://www.usmart.hk/favicon.ico',
  base: '/broker-h5/',
  outDir: './.vitepress/broker-h5',
  themeConfig: {
    logo: 'https://www.usmart.hk/favicon.ico',
    siteTitle: 'broker-h5',
    sidebar: [
      {
        text: 'Introduction',
        link: '/',
      },
      {
        text: 'icon for react',
        link: '/icon/',
      },
      {
        text: 'Plugins',
        items: [
          {
            text: 'smartSkin',
            link: '/plugins/smart-skin/',
          },
          {
            text: 'jsBridge',
            link: '/plugins/js-bridge/',
          },
        ],
      },
      {
        text: 'utils',
        items: [
          {
            text: 'domain',
            link: '/utils/domain/',
          },
        ],
      },
      {
        text: 'ENUM',
        items: [
          {
            text: 'global enum',
            link: '/enum/',
          },
        ],
      },
    ],
  },
}