import { brokerType } from '../html-utils/index'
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
export const getBucket = (isPrivate = false, ENV: string, BROKER: string) => {
  const mte_uat_bucket =
    'web-static-mte-uat-1319870113.cos.accelerate.myqcloud.com'
  const mte_uat_bucket_private =
    'web-mte-uat-1319870113.cos.accelerate.myqcloud.com'
  const BUCKET_MAP: any = {
    LOCAL: null, // 使用UAT配置
    UAT: {
      PUBLIC: {
        FINSMART:
          'web-static-finsmart-uat-1319870113.cos.accelerate.myqcloud.com',
        MTE: mte_uat_bucket,
        TA: mte_uat_bucket,
        MERCURY: mte_uat_bucket,
      },
      PRIVATE: {
        FINSMART: 'web-finsmart-uat-1319870113.cos.accelerate.myqcloud.com',
        MTE: mte_uat_bucket_private,
        TA: mte_uat_bucket_private,
        MERCURY: mte_uat_bucket_private,
      },
    },
    PRO: {
      PUBLIC: {
        FINSMART:
          'web-static-finsmart-prd-1319870113.cos.accelerate.myqcloud.com',
        MTE: 'web-static-mte-prd-1319870113.cos.accelerate.myqcloud.com',
        TA: 'web-static-ta-prd-1319870113.cos.accelerate.myqcloud.com', // 待确认
        MERCURY:
          'web-static-mercury-prd-1319870113.cos.accelerate.myqcloud.com', // 待确认
      },
      PRIVATE: {
        FINSMART: 'web-finsmart-prd-1319870113.cos.accelerate.myqcloud.com',
        MTE: 'web-mte-prd-1319870113.cos.accelerate.myqcloud.com', // 待申请
        TA: 'web-ta-prd-1319870113.cos.accelerate.myqcloud.com', // 待确认
        MERCURY: 'web-mercury-prd-1319870113.cos.accelerate.myqcloud.com', // 待确认
      },
    },
  }
  // 使用UAT配置
  BUCKET_MAP.LOCAL = BUCKET_MAP.UAT
  const env = ENV.toUpperCase()
  const accessType = isPrivate ? 'PRIVATE' : 'PUBLIC'
  const SYSTEM = BROKER.toUpperCase()
  return BUCKET_MAP[env][accessType][SYSTEM] || BUCKET_MAP.PROD.PUBLIC.MTE
}

const getDomain = (appType: AppType, environment: Environment): string => {
  // mercury使用ta环境
  const proxyType = isPro ? appType : appType === 'mercury' ? 'ta' : appType
  const domains: any = {
    LOCAL: {
      JY: ORIGIN,
      HZ: ORIGIN,
      BUCKET: getBucket(false, ENV, brokerType),
      BUCKET_PRIVATE: getBucket(true, ENV, brokerType),
      M: `http://${proxyType}-m-uat.feisima.com`,
      ADMIN: `http://${proxyType}-admin-uat.feisima.com`,
    },
    DEV: {
      JY: `${protocol}//${proxyType}-jy-${environment}.feisima.com`,
      HZ: `${protocol}//hz-${environment}.finsmart.sg`,
    },
    SIT: {
      JY: `${protocol}//${proxyType}-jy-${environment}.feisima.com`,
      HZ: `${protocol}//hz-${environment}.finsmart.sg`,
    },
    UAT: {
      JY: `${protocol}//${proxyType}-jy-${environment}.feisima.com`,
      HZ: `${protocol}//hz-${environment}.finsmart.sg`,
      BUCKET: getBucket(false, ENV, brokerType),
      BUCKET_PRIVATE: getBucket(true, ENV, brokerType),
      M: `${protocol}//${proxyType}-m-${environment}.feisima.com`,
      ADMIN: `${protocol}//${proxyType}-admin-${environment}.feisima.com`,
    },
    PRO: {
      JY: `${protocol}//${proxyType}-jy.feisima.com`,
      HZ: `${protocol}//hz.feisima.com`,
      BUCKET: getBucket(false, ENV, brokerType),
      BUCKET_PRIVATE: getBucket(true, ENV, brokerType),
      M: `${protocol}//${proxyType}-m.feisima.com`,
      ADMIN: `${protocol}//${proxyType}-admin.feisima.com`,
    },
  }

  return domains[environment]
}

const API_BASE_URL = getDomain(brokerType, ENV)
const DOMAIN = { ENV, isPro, API_BASE_URL }
export { ENV, isPro, API_BASE_URL, DOMAIN }
