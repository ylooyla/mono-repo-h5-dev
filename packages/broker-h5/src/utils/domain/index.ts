const { protocol, host, origin } = window.location
const isHk = !!['yxzq.com', 'usmart8.com', 'usmart.hk'].find((h) =>
  host.includes(h)
)
const isSG = !isHk
// 判断当前环境，默认是生产环境
let ENV = 'PRO'
if (host.includes('localhost') || host.includes('10.210')) {
  ENV = 'LOCAL'
}
if (host.includes('-dev')) {
  ENV = 'DEV'
}
if (host.includes('-sit')) {
  ENV = 'SIT'
}
if (host.includes('-uat')) {
  ENV = 'UAT'
}
const isPro = ENV === 'PRO'
const envHost = `${isPro ? '' : '-' + ENV}.${isHk ? 'yxzq' : 'usmartsg'}`
const ENV_CONFIG = new Map()
ENV_CONFIG.set('LOCAL', {
  JY: origin + '/jy',
  HZ: origin + '/hz',
  ZX: origin + '/zx',
  WJ: origin + '/wj',
  WECHAT_APPID: 'wx332a1e234a6b259e',
  WEIBO_APPID: '2546066516',
})
ENV_CONFIG.set('DEV', {
  JY: `${protocol}//jy${envHost}.com`,
  HZ: `${protocol}//hz${envHost}.com`,
  ZX: `${protocol}//zx${envHost}.com`,
  WJ: `${protocol}//wj${envHost}.com`,
  WECHAT_APPID: 'wx332a1e234a6b259e',
  WEIBO_APPID: '2546066516',
})
ENV_CONFIG.set('SIT', {
  JY: `${protocol}//jy${envHost}.com`,
  HZ: `${protocol}//hz${envHost}.com`,
  ZX: `${protocol}//zx${envHost}.com`,
  WJ: `${protocol}//wj${envHost}.com`,
  WECHAT_APPID: 'wx332a1e234a6b259e',
  WEIBO_APPID: '2546066516',
})
ENV_CONFIG.set('UAT', {
  JY: `${protocol}//jy${envHost}.com`,
  HZ: `${protocol}//hz${envHost}.com`,
  ZX: `${protocol}//zx${envHost}.com`,
  WJ: `${protocol}//wj${envHost}.com`,
  WECHAT_APPID: 'wxb07451728819ed30', // 优萍的公众号
  WEIBO_APPID: '4242804640',
})
ENV_CONFIG.set('PRO', {
  JY: `${protocol}//jy${envHost}.com`,
  HZ: `${protocol}//hz${envHost}.com`,
  ZX: `${protocol}//zx${envHost}.com`,
  WJ: `${protocol}//wj${envHost}.com`,
  WECHAT_APPID: 'wxdf134a693e1edfc2',
  WEIBO_APPID: '1560173683',
})

const API_BASE_URL = ENV_CONFIG.get(ENV)
export { isHk, isSG, ENV, isPro, API_BASE_URL }
