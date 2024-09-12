import { APP_NAME } from '../html-utils/index'
const { protocol, host, origin, hostname, port } = window.location
const ORIGIN = `${protocol}//${hostname}${port && ':' + port}`
type AppType = 'ta' | 'mte' | 'mercury'
type Environment = 'LOCAL' | 'DEV' | 'SIT' | 'UAT' | 'PRO'

// 判断当前环境，默认是生产环境
let ENV: any = 'PRO'
const ENV_MAP: any = {
  LOCAL: '10.210',
  DEV: '-dev',
  SIT: '-sit',
  UAT: '-uat',
}
Object.keys(ENV_MAP).forEach((key: string) => {
  if (key === 'LOCAL') {
    ENV = host.includes(ENV_MAP[key]) || host.includes('localhost') ? key : ENV
  } else {
    ENV = host.includes(ENV_MAP[key]) ? key : ENV
  }
})
const isPro = ENV === 'PRO'

const getDomain = (appType: AppType, environment: Environment): string => {
  // mercury使用ta环境
  const proxyType = isPro ? appType : appType === 'mercury' ? 'ta' : appType
  const domains: any = {
    LOCAL: {
      JY: ORIGIN,
      HZ: ORIGIN,
      BUCKET: `web-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      BUCKET_PRIVATE: `web-static-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      M: `http://${proxyType}-m-uat.feisima.com`,
      ADMIN: `http://${proxyType}-admin-uat.feisima.com`,
    },
    DEV: {
      JY: `${protocol}//${proxyType}-jy-uat.feisima.com`,
      HZ: `${protocol}//hz-uat.finsmart.sg`,
      BUCKET: `web-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      BUCKET_PRIVATE: `web-static-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      M: `${protocol}//${proxyType}-m-uat.feisima.com`,
      ADMIN: `${protocol}//${proxyType}-admin-uat.feisima.com`,
    },
    SIT: {
      JY: `${protocol}//${proxyType}-jy-uat.feisima.com`,
      HZ: `${protocol}//hz-uat.finsmart.sg`,
      BUCKET: `web-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      BUCKET_PRIVATE: `web-static-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      M: `${protocol}//${proxyType}-m-uat.feisima.com`,
      ADMIN: `${protocol}//${proxyType}-admin-uat.feisima.com`,
    },
    UAT: {
      JY: `${protocol}//${proxyType}-jy-uat.feisima.com`,
      HZ: `${protocol}//hz-uat.finsmart.sg`,
      BUCKET: `web-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      BUCKET_PRIVATE: `web-static-${proxyType}-uat-1319870113.cos.accelerate.myqcloud.com`,
      M: `${protocol}//${proxyType}-m-uat.feisima.com`,
      ADMIN: `${protocol}//${proxyType}-admin-uat.feisima.com`,
    },
    PRO: {
      JY: `${protocol}//${proxyType}-jy.feisima.com`,
      HZ: `${protocol}//hz.feisima.com`,
      BUCKET: `web-${proxyType}-prd-1319870113.cos.accelerate.myqcloud.com`,
      BUCKET_PRIVATE: `web-static-${proxyType}-prd-1319870113.cos.accelerate.myqcloud.com`,
      M: `${protocol}//${proxyType}-m.feisima.com`,
      ADMIN: `${protocol}//${proxyType}-admin.feisima.com`,
    },
  }
  return domains[environment]
}

const API_BASE_URL = getDomain(APP_NAME, ENV)
const DOMAIN = { ENV, isPro, API_BASE_URL }
export { ENV, isPro, API_BASE_URL, DOMAIN }
