// 此处只用vant-react-cli的打包功能
export default {
  name: 'broker-h5',
  build: {
    css: {
      preprocessor: 'scss',
    },
  },
  site: {
    title: 'broker-h5',
    logo: 'https://www.usmart.hk/favicon.ico',
    nav: [
      {
        title: '开发指南',
        items: [
          {
            path: 'home',
            title: '介绍',
          },
          {
            path: 'quickstart',
            title: '快速上手',
          },
        ],
      },
      {
        title: '基础组件',
        items: [
          {
            path: 'layout',
            title: 'layout',
          },
        ],
      },
    ],
  },
};
