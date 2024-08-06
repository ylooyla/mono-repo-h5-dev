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

const getDomain = (appType: AppType, environment: Environment): string => {
  const domains: any = {
    LOCAL: {
      JY: ORIGIN,
      HZ: ORIGIN,
    },
    DEV: {
      JY: `${protocol}//${appType}-jy-${environment}.feisima.com`,
      HZ: `${protocol}//hz-${environment}.finsmart.sg`,
    },
    SIT: {
      JY: `${protocol}//${appType}-jy-${environment}.feisima.com`,
      HZ: `${protocol}//hz-${environment}.finsmart.sg`,
    },
    UAT: {
      JY: `${protocol}//${appType}-jy-${environment}.feisima.com`,
      HZ: `${protocol}//hz-${environment}.finsmart.sg`,
    },
    PRO: {
      JY: `${protocol}//${appType}-jy.feisima.com`,
      HZ: `${protocol}//hz.finsmart.sg`,
    },
  }

  return domains[environment]
}

const API_BASE_URL = getDomain(brokerType, ENV)
const DOMAIN = { ENV, isPro, API_BASE_URL }
export default DOMAIN
export { ENV, isPro, API_BASE_URL }
