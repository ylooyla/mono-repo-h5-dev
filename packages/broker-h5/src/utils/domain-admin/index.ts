const ORIGIN = window.location.origin
const PROTOCOL = window.location.protocol
const HOSTNAME = window.location.hostname

type EnvironmentType = 'LOCAL' | 'DEV' | 'SIT' | 'UAT' | 'PROD'
let envName: EnvironmentType = 'PROD'

if (
  HOSTNAME.startsWith('localhost') ||
  HOSTNAME.startsWith('127.0.0.1') ||
  HOSTNAME.startsWith('10.210')
) {
  envName = 'LOCAL'
} else if (HOSTNAME.includes('-dev')) {
  envName = 'DEV'
} else if (HOSTNAME.includes('-sit')) {
  envName = 'SIT'
} else if (HOSTNAME.includes('-uat')) {
  envName = 'UAT'
}

const Environment = {
  IS_LOCAL: envName === 'LOCAL',
  IS_DEV: envName === 'DEV',
  IS_SIT: envName === 'SIT',
  IS_UAT: envName === 'UAT',
  IS_PROD: envName === 'PROD',
}

const ENV = envName

declare global {
  interface Window {
    __BROKER_APP_NAME__?: string;
  }
}

const isMatchingSystem = (keywords: any, appName: any) => {
  return (
    keywords.some((keyword: string) => HOSTNAME.includes(keyword)) ||
    window.__BROKER_APP_NAME__ === appName ||
    (typeof process !== 'undefined' && process.env?.VUE_APP_NAME === appName) // 这个方法不生效，优先使用window.__BROKER_APP_NAME__
  )
}

const SYSTEM = {
  FINS: isMatchingSystem(['fins-'], 'fins'),
  FINSMART: isMatchingSystem(['finsmart.'], 'finsmart'),
  MTE: isMatchingSystem(['mtesecurities.', 'mte-'], 'mte'),
  MERCURY: isMatchingSystem(['mercury-'], 'mercury'),
  TA: isMatchingSystem(['ta-'], 'ta'),
  GC: isMatchingSystem(['GCSECINT', 'gcsecint', 'gc-','capforce-'], 'gc'),
  DCMSG: isMatchingSystem(['dcmsg-'], 'dcmsg'),
  AEI: isMatchingSystem(['aei-'], 'aei'),
  SWHY: isMatchingSystem(['swhy-'], 'swhy') || isMatchingSystem(['maribank-'], 'maribank'), // 临时处理MARIBANK的也判断为申万的，用于走申万的接口服务
  MARIBANK: isMatchingSystem(['maribank-'], 'maribank'),
}

const IS_FINS = SYSTEM.FINS
const IS_FINSMART = SYSTEM.FINSMART
const IS_MTE = SYSTEM.MTE
const IS_MERCURY = SYSTEM.MERCURY
const IS_TA = SYSTEM.TA
const IS_GC = SYSTEM.GC
const IS_DCMSG = SYSTEM.DCMSG
const IS_AEI = SYSTEM.AEI
const IS_SWHY = SYSTEM.SWHY
const IS_MARIBANK = SYSTEM.MARIBANK
const APP_TYPES = {
  FINS: 1000, // UAT环境标准版演示app
  MTE: 1001,
  MERCURY: 1002,
  TA: 1003,
  GC: 1004,
  DCMSG: 1005,
  SWHY: 1009, // 申万宏源
  AEI: 1010,
  MARIBANK: 1011, // 暂定，演示用
} as const

const APP_TYPE_KEY_MAP: any = Object.keys(APP_TYPES).reduce((map, key) => {
  map[APP_TYPES[key as keyof typeof APP_TYPES]] = key.toLowerCase()
  return map
}, {} as Record<(typeof APP_TYPES)[keyof typeof APP_TYPES], string>)

const getAppType = (): number => {
  if (SYSTEM.MTE) return APP_TYPES.MTE
  if (SYSTEM.MERCURY) return APP_TYPES.MERCURY
  if (SYSTEM.TA) return APP_TYPES.TA
  if (SYSTEM.GC) return APP_TYPES.GC
  if (SYSTEM.FINS) return APP_TYPES.FINS
  if (SYSTEM.DCMSG) return APP_TYPES.DCMSG
  if (SYSTEM.AEI) return APP_TYPES.AEI
  if (SYSTEM.SWHY) return APP_TYPES.SWHY
  if (SYSTEM.MARIBANK) return APP_TYPES.MARIBANK
  return APP_TYPES.MERCURY
}
const getAppName = () => {
  for (const [key, value] of Object.entries(SYSTEM)) {
    if (value) {
      return key.toLowerCase()
    }
  }
  return ''
}

const appType = getAppType()
const appName = getAppName()

const getMHost = (env: EnvironmentType): string | null => {
  if (IS_FINSMART) {
    return env === 'UAT' || env === 'SIT' ? 'm-uat.finsmart.sg' : 'm.finsmart.sg'
  }
  const SUFFIX_MAP: Partial<Record<EnvironmentType, string>> = {
    LOCAL: 'm-uat.feisima.com',
    SIT: 'm-sit.feisima.com',
    UAT: 'm-uat.feisima.com',
    PROD: 'm.feisima.com',
  }
  const hostSuffix = SUFFIX_MAP[env]
  const hostPrefix = APP_TYPE_KEY_MAP[appType]
  return `${hostPrefix}-${hostSuffix}`
}

const getBucketEnv = (): string => {
  const BUCKETENVMap: any = {
    uat: Environment.IS_UAT || Environment.IS_SIT || Environment.IS_LOCAL, // 暂时只用uat的桶
    prd: Environment.IS_PROD,
  }

  for (const key in BUCKETENVMap) {
    if (BUCKETENVMap[key]) {
      return key
    }
  }
  return 'prd'
}

const BUCKET_ENV = getBucketEnv()

const MAP_API: Record<string, Record<string, string>> = {
  LOCAL: {
    ADMIN: ORIGIN + '/proxy-admin-host',
    HZ: ORIGIN + '/proxy-hz-host',
    HZ_OPEN: ORIGIN + '/proxy-hz_open-host',
    OPEN: ORIGIN + '/proxy-open-host',
    SWHY_JY: ORIGIN + '/proxy-swhy-host',
    ND_JY: ORIGIN + '/proxy-nd-jy-host',
    MH: `${PROTOCOL}//${getMHost('UAT')}`,
    FINSMART_BUCKET: `web-static-finsmart-uat-1319870113.cos.accelerate.myqcloud.com`,
    FINSMART_BUCKET_PRIVATE: `web-finsmart-uat-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET: `web-static-${
      IS_FINSMART ? 'finsmart' : 'mte'
    }-uat-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET_PRIVATE: `web-${
      IS_FINSMART ? 'finsmart' : 'mte'
    }-uat-1319870113.cos.accelerate.myqcloud.com`,
  },
  SIT: {
    ADMIN: ORIGIN,
    SWHY_JY: `${PROTOCOL}//sw-jy-sit.usmartsg.com`,
    ND_JY: `${PROTOCOL}//nd-jy-sit.usmartsg.com`,
    HZ: `${PROTOCOL}//hz-uat.finsmart.sg`,
    HZ_OPEN: `${PROTOCOL}//open-hz-uat.finsmart.sg`, // 白标中台使用，无需鉴权，uat没申请feisima
    OPEN: `${PROTOCOL}//open-uat.finsmart.sg`,
    MH: `${PROTOCOL}//${getMHost('SIT')}`,
    FINSMART_BUCKET: `web-static-finsmart-uat-1319870113.cos.accelerate.myqcloud.com`,
    FINSMART_BUCKET_PRIVATE: `web-finsmart-uat-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET: `web-static-${
      IS_FINSMART ? 'finsmart' : 'mte' // uat环境白标默认只有mte桶
    }-uat-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET_PRIVATE: `web-${
      IS_FINSMART ? 'finsmart' : 'mte'
    }-uat-1319870113.cos.accelerate.myqcloud.com`,
  },
  UAT: {
    ADMIN: ORIGIN,
    SWHY_JY: `${PROTOCOL}//sw-jy-uat.usmartsg.com`,
    ND_JY: `${PROTOCOL}//nd-jy-uat.usmartsg.com`,
    HZ: `${PROTOCOL}//hz-uat.finsmart.sg`,
    HZ_OPEN: `${PROTOCOL}//open-hz-uat.finsmart.sg`, // 白标中台使用，无需鉴权，uat没申请feisima
    OPEN: `${PROTOCOL}//open-uat.finsmart.sg`,
    MH: `${PROTOCOL}//${getMHost('UAT')}`,
    FINSMART_BUCKET: `web-static-finsmart-uat-1319870113.cos.accelerate.myqcloud.com`,
    FINSMART_BUCKET_PRIVATE: `web-finsmart-uat-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET: `web-static-${
      IS_FINSMART ? 'finsmart' : 'mte' // uat环境白标默认只有mte桶
    }-uat-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET_PRIVATE: `web-${
      IS_FINSMART ? 'finsmart' : 'mte'
    }-uat-1319870113.cos.accelerate.myqcloud.com`,
  },
  PROD: {
    ADMIN: ORIGIN,
    SWHY_JY: `${PROTOCOL}//sw-broker.feisima.com`,
    ND_JY: `${PROTOCOL}//nd-jy.usmartsg.com`,
    HZ: `${PROTOCOL}//hz.feisima.com`,
    HZ_OPEN: `${PROTOCOL}//hz-open.feisima.com:8443`, // 白标admin侧hz的域名，只有生产申请了，暂时没用到
    OPEN: `${PROTOCOL}//open.finsmart.sg`, // finsmart中台接口使用的域名
    MH: `${PROTOCOL}//${getMHost('PROD')}`,
    FINSMART_BUCKET: `web-static-finsmart-prd-1319870113.cos.accelerate.myqcloud.com`,
    FINSMART_BUCKET_PRIVATE: `web-finsmart-prd-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET: `web-static-${
      IS_FINSMART ? 'finsmart' : APP_TYPE_KEY_MAP[appType]
    }-prd-1319870113.cos.accelerate.myqcloud.com`,
    BUCKET_PRIVATE: `web-${
      IS_FINSMART ? 'finsmart' : APP_TYPE_KEY_MAP[appType]
    }-prd-1319870113.cos.accelerate.myqcloud.com`,
  },
}

console.log('broker-h5 ENV==>', ENV)
console.log('broker-h5 appType', appType)
console.log('broker-h5  appName', appName)
console.log('broker-h5 MAP_API:', MAP_API)
console.log('broker-h5 API_BASE_URL', MAP_API[ENV])

const API_BASE_URL = MAP_API[ENV]

export {
  API_BASE_URL,
  IS_FINS,
  IS_FINSMART,
  IS_MTE,
  IS_MERCURY,
  IS_TA,
  IS_GC,
  IS_DCMSG,
  IS_AEI,
  IS_SWHY,
  IS_MARIBANK,
  appType,
  appName,
  ENV,
  BUCKET_ENV,
  SYSTEM,
}

export default {
  ...Environment,
  MAP_API,
  API_BASE_URL,
  IS_FINS,
  IS_FINSMART,
  IS_MTE,
  IS_MERCURY,
  IS_TA,
  IS_GC,
  IS_DCMSG,
  IS_AEI,
  IS_SWHY,
  IS_MARIBANK,
  appType,
  appName,
  ENV,
  BUCKET_ENV,
  SYSTEM,
}

