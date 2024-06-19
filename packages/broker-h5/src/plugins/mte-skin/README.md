## SmartSkin：web主题颜色切换 ts

1. 支持web主题颜色切换
2. 方便调试切换主题颜色

## 使用方法


```ts
import { SmartSkin } from 'broker-h5/es/smart-skin'


// export interface IOptions {
//     skinTypeList: Array<string> // 多种颜色情况下所有的主题class
//     currentSkin: string // 传入默认皮肤主题
//     followUpSystem?: boolean // 是否跟随系统
//     darkSkinType?: string // 跟随系统深色模式
//     lightSkinStype?: string // 跟随系统浅色模式
//     debugger?: boolean // 是否开启调试
// }

// 创建实例
const smartSkin = new SmartSkin({
    skinTypeList: ['app__white_theme', 'app__black_theme', 'app__blue_theme'],
    currentSkin: `app__${getUaValue('skinType')}_theme`,
    darkSkinType: `app__${getUaValue('skinType')}_theme`,
    lightSkinStype: 'app__white_theme',
    followUpSystem: false, // 此处iOS app内设置true
    debugger: DOMAIN.IS_LOCAL_DEV, 
})

// 皮肤初始化
smartSkin.init()

// 其他方法

// 移除所有的主题class
removeAllSkinType()

// 主题切换
changeSkinType()
```

## 全局变量定义

`black.scss`

```
.app__black_theme {
    // 主体颜色相关
    --theme-color-primary: #6671FF;// 主色，品牌色、链接
    --theme-color-safe: #00994F; // 绿涨色，安全色
    --theme-color-sale: #E05C2D; // 红跌色，卖出色
    --theme-color-grey: #858999; // 平色
    --theme-color-warn: #C78600; // 黄色，提醒
    --theme-color-danger: #CC344A; // 红色，危险色
    // 字体颜色
    --font-color-1: rgba(163, 165, 179, 1);
    --font-color-2: rgba(163, 165, 179, 0.7);
    --font-color-3: rgba(163, 165, 179, 0.5);
    --font-color-4: rgba(163, 165, 179, 0.3);
    // 背景色
    --bg-color: #101014;
    // 前景色
    --foreground-color: #19191F;
    // 色块底色
    --block-color: #2B2B30;
    // 表格边框
    --table-border-color: #303035;
    // 浮层/弹窗
    --popup-color: #2B2B30;
    // 分割线
    --split-color: #303035;
    // 弹窗上的分割线
    --popup-split-color: #303035;
    // 开关边框
    --switch-color: #555665;
    // 国家组件index
    --index-color: #6671FF;
    // loading背景
    --loading-color: #292933;
    // 特色色块
    --cheack-color: rgba(102,113,255,0.1);
    // 步骤条虚线颜色
    --borderx-color: #5D5E66;
    // 账户明细页字体颜色
    --font-colorx: #D3D4E6;
}

```

