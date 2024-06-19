# domian

```ts
// export { isHk, isSG, ENV, isPro, API_BASE_URL }

// 引入方式 
import { API_BASE_URL } from 'broker-h5/es/utils'

// 或者
import domain from 'broker-h5/es/utils'
domain.API_BASE_URL
```

## 说明

### isHk

是否是香港站点

### isSG

是否是SG

### ENV

当前是什么环境

`LOCAL`、`DEV`、`SIT`、`UAT`、`PRO`

### isPro

是否是生成环境，当ENV === 'PRO'

### API_BASE_URL

```ts
ENV_CONFIG.set('PRO', {
  JY: `${protocol}//jy${envHost}.com`, // 交易接口域名
  HZ: `${protocol}//hz${envHost}.com`, // 行情接口域名
  ZX: `${protocol}//zx${envHost}.com`, // 智投接口域名
  WJ: `${protocol}//wj${envHost}.com`, // 日志上报接口
  WECHAT_APPID: 'wxdf134a693e1edfc2',
  WEIBO_APPID: '1560173683',
})
```
