
## 介绍

1. 支持web主题颜色切换
2. 方便调试切换主题颜色

## 设计规范

SG新增蓝色皮肤和黑色皮肤优化 Simple White ( 简约白）, Starry Night（星空黑）, Soothing Blue（静谧蓝）

1. [主要页面蓝色皮肤参考](https://lanhuapp.com/web/#/item/project/detailDetach?tid=46e83b55-e652-4b7a-bbe2-452725e81e1b&pid=e3ca65fa-69ca-448f-b0eb-8078ed701c94&project_id=e3ca65fa-69ca-448f-b0eb-8078ed701c94&image_id=6a00ab42-199a-4a23-ba4a-bb1134725ee6&fromEditor=true&type=image)
2. [主要页面黑色皮肤参考](https://lanhuapp.com/web/#/item/project/detailDetach?tid=46e83b55-e652-4b7a-bbe2-452725e81e1b&pid=e3ca65fa-69ca-448f-b0eb-8078ed701c94&project_id=e3ca65fa-69ca-448f-b0eb-8078ed701c94&image_id=e26b231b-55ba-4c31-b975-1d7a7984da6e&fromEditor=true&type=image)
3. [蓝色皮肤规范](https://lanhuapp.com/web/#/item/project/detailDetach?tid=46e83b55-e652-4b7a-bbe2-452725e81e1b&pid=e3ca65fa-69ca-448f-b0eb-8078ed701c94&project_id=e3ca65fa-69ca-448f-b0eb-8078ed701c94&image_id=6591ee0a-ab78-40e8-937f-f0a066414fb8&fromEditor=true&type=image)
4. [黑色皮肤优化后规范](https://lanhuapp.com/web/#/item/project/detailDetach?tid=46e83b55-e652-4b7a-bbe2-452725e81e1b&pid=e3ca65fa-69ca-448f-b0eb-8078ed701c94&project_id=e3ca65fa-69ca-448f-b0eb-8078ed701c94&image_id=dd7fbe11-10ea-41d0-a477-d6141f9b5bfc&fromEditor=true&type=image)
5. [公用图标库](https://lanhuapp.com/web/#/item/project/detailDetach?tid=46e83b55-e652-4b7a-bbe2-452725e81e1b&pid=e3ca65fa-69ca-448f-b0eb-8078ed701c94&project_id=e3ca65fa-69ca-448f-b0eb-8078ed701c94&image_id=cfd1f6fb-daca-4fef-a587-8efbecabfb1a&fromEditor=true&type=image)

## 使用方法

如果不是在入口文件中main.js、main.ts中初始化则需要引入css

```scss
// 在入口文件中初始化忽略
@import "~broker-h5/es/plugins/smart-skin/theme/mte/styles/index.css";
// 动态引入 main
```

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
    currentSkin: `app__${getUaValue('skinType') || 'white'}_theme`,
    darkSkinType: `app__${getUaValue('skinType') || 'black'}_theme`,
    lightSkinStype: 'app__white_theme',
    followUpSystem: isIOS, // 此处App配置来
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

[view white.scss](https://git.yxzq.com/web/packages/broker-h5/blob/master/src/plugins/smart-skin/styles/white.scss)

[view black.scss](https://git.yxzq.com/web/packages/broker-h5/blob/master/src/plugins/smart-skin/styles/black.scss)

[view blue.scss](https://git.yxzq.com/web/packages/broker-h5/blob/master/src/plugins/smart-skin/styles/blue.scss)
