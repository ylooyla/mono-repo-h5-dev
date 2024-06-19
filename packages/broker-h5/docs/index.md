# 盈立证券移动h5项目公共（通用的业务组件、插件、loader、全局配置）库

> 逐步替换掉yx-base-h5 （此库不支持摇树优化）

文档地址：[http://m-dev.usmart8.com/broker-h5/](http://m-dev.usmart8.com/broker-h5/)

## Introduction

这是基于usmart h5 资源库，文档是基于[vitepress](https://vitepress.vuejs.org/)编写的

统一维护所有的H5相关的plugins、loaders、components、enum、map等

git url: <https://git.yxzq.com/web/packages/mono-repo-mobile>

## deploy

build libiray 、build docs 、 generate tags commit msg with `--relaese`

only build docs commit msg with `--docs`

## 资源库目录结构

```ts
|- es
|- docs // https://vitepress.vuejs.org/
| |- .vitepress
| | |- config.js // vitepress config
|- src 源码目录
    |- components 全局组件目录
        |- layout
            |- index.scss 样式
            |- Layout.tsx 组件名称大写开头（Pascal/UpperCamelCase）
            |- index.ts 入口文件
            |- README.md readme文件
    |- icon
        |- arrow
            |- index.scss
            |- index.tsx
            |- xxx.png / xxx.svg
        |- index.ts
    |- enum
        |- index.ts
    |- hooks 自定义的全局hooks
        |- useXXXX
        |- index.ts
    |- map
        |- index.ts
    |- utils 通用工具包
        |-domain
            |- index.ts

```

## 引用规范

插件规范

```ts
import { jsBridge } from 'broker-h5/es/plugins/'
```

## commitlint

 format commit msg: [Get more information](https://github.com/conventional-changelog/commitlint/#what-is-commitlint)
