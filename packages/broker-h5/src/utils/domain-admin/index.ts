const ORIGIN = window.location.origin;
const PROTOCOL = window.location.protocol;
const HOSTNAME = window.location.hostname;

type EnvironmentType = 'LOCAL' | 'DEV' | 'SIT' | 'UAT' | 'PROD';
let envName: EnvironmentType = 'PROD';

if (
    HOSTNAME.startsWith('localhost') ||
    HOSTNAME.startsWith('127.0.0.1') ||
    HOSTNAME.startsWith('10.210')
) {
    envName = 'LOCAL';
} else if (HOSTNAME.includes('-dev')) {
    envName = 'DEV';
} else if (HOSTNAME.includes('-sit')) {
    envName = 'SIT';
} else if (HOSTNAME.includes('-uat')) {
    envName = 'UAT';
}

const Environment = {
    IS_LOCAL: envName === 'LOCAL',
    IS_DEV: envName === 'DEV',
    IS_SIT: envName === 'SIT',
    IS_UAT: envName === 'UAT',
    IS_PROD: envName === 'PROD'
};

const ENV = envName;
console.log('ENV==>', ENV);

const SYSTEM = {
    //@ts-ignore
    FINSMART: HOSTNAME.includes('finsmart.') || process.env.VUE_APP_ENV === 'finsmart',
    MTE: HOSTNAME.includes('mtesecurities.') || HOSTNAME.includes('mte-'),
    MERCURY: HOSTNAME.includes('mercury-'),
    TA: HOSTNAME.includes('ta-')
};

 const IS_FINSMART = SYSTEM.FINSMART;
 const IS_MTE = SYSTEM.MTE;

const APP_TYPES = {
    MTE: 1001,
    MERCURY: 1002,
    TA: 1003
} as const;

const getAppType = (): number => {
    if (SYSTEM.MTE) {
        return APP_TYPES.MTE;
    } else if (SYSTEM.MERCURY) {
        return APP_TYPES.MERCURY;
    } else if (SYSTEM.TA) {
        return APP_TYPES.TA;
    } else {
        return APP_TYPES.MERCURY; // default appType
    }
};

const appType = getAppType();

const getMHost = (env: EnvironmentType): string | null => {
    const BROKER_M_HOST_MAP: Record<string, Record<number, string>> = {
        LOCAL: {
            [APP_TYPES.MTE]: 'mte-m-uat.feisima.com',
            [APP_TYPES.MERCURY]: 'ta-m-uat.feisima.com', // uat环境与ta共用域名
            [APP_TYPES.TA]: 'ta-m-uat.feisima.com'
        },
        UAT: {
            [APP_TYPES.MTE]: 'mte-m-uat.feisima.com',
            [APP_TYPES.MERCURY]: 'ta-m-uat.feisima.com',
            [APP_TYPES.TA]: 'ta-m-uat.feisima.com'
        },
        PROD: {
            [APP_TYPES.MTE]: 'mte-m.feisima.com',
            [APP_TYPES.MERCURY]: 'mercury-m.feisima.com',
            [APP_TYPES.TA]: 'ta-m.feisima.com'
        }
    };
    BROKER_M_HOST_MAP.LOCAL = BROKER_M_HOST_MAP.UAT;

    if (IS_FINSMART) {
        return env === 'UAT' ? 'm-uat.finsmart.sg' : 'm.finsmart.sg';
    }
    return BROKER_M_HOST_MAP[env][appType] || null;
};

const getBucket = (isPrivate = false, env: EnvironmentType = ENV): string => {
  const mte_uat_bucket = 'web-static-mte-uat-1319870113.cos.accelerate.myqcloud.com';
  const mte_uat_bucket_private = 'web-mte-uat-1319870113.cos.accelerate.myqcloud.com';
  const finsmart_uat_bucket = 'web-static-finsmart-uat-1319870113.cos.accelerate.myqcloud.com';
  const finsmart_uat_bucket_private = 'web-finsmart-uat-1319870113.cos.accelerate.myqcloud.com';

  const BUCKET_MAP: Record<string, Record<string, Record<string, string>>> = {
      LOCAL: {
          PUBLIC: {
              'MTE': mte_uat_bucket,
              'MERCURY': mte_uat_bucket,
              'TA': mte_uat_bucket,
              'FINSMART': finsmart_uat_bucket,
          },
          PRIVATE: {
              'MTE': mte_uat_bucket_private,
              'MERCURY': mte_uat_bucket_private,
              'TA': mte_uat_bucket_private,
              'FINSMART': finsmart_uat_bucket_private,
          }
      },
      UAT: {
          PUBLIC: {
              'MTE': mte_uat_bucket,
              'MERCURY': mte_uat_bucket,
              'TA': mte_uat_bucket,
              'FINSMART': finsmart_uat_bucket,
          },
          PRIVATE: {
              'MTE': mte_uat_bucket_private,
              'MERCURY': mte_uat_bucket_private,
              'TA': mte_uat_bucket_private,
              'FINSMART': finsmart_uat_bucket_private,
          }
      },
      PROD: {
          PUBLIC: {
              'MTE': 'web-static-mte-prd-1319870113.cos.accelerate.myqcloud.com',
              'MERCURY': 'web-static-mercury-prd-1319870113.cos.accelerate.myqcloud.com',
              'TA': 'web-static-ta-prd-1319870113.cos.accelerate.myqcloud.com',
              'FINSMART': 'web-static-finsmart-prd-1319870113.cos.accelerate.myqcloud.com',
          },
          PRIVATE: {
              'MTE': 'web-mte-prd-1319870113.cos.accelerate.myqcloud.com',
              'MERCURY': 'web-mercury-prd-1319870113.cos.accelerate.myqcloud.com',
              'TA': 'web-ta-prd-1319870113.cos.accelerate.myqcloud.com',
              'FINSMART': 'web-finsmart-prd-1319870113.cos.accelerate.myqcloud.com',
          }
      }
  };

  BUCKET_MAP.LOCAL = BUCKET_MAP.UAT;

  const accessType = isPrivate ? 'PRIVATE' : 'PUBLIC';

  let systemKey: string | null = null;
  if (SYSTEM.MTE) {
      systemKey = 'MTE';
  } else if (SYSTEM.MERCURY) {
      systemKey = 'MERCURY';
  } else if (SYSTEM.TA) {
      systemKey = 'TA';
  } else if (SYSTEM.FINSMART) {
      systemKey = 'FINSMART';
  }

  if (systemKey) {
      return BUCKET_MAP[env][accessType][systemKey] || BUCKET_MAP.PROD.PUBLIC['MTE']; // 默认返回 MTE 生产公共桶
  }

  return BUCKET_MAP.PROD.PUBLIC['MTE']; // 如果没有匹配的系统，返回默认的 MTE 公共桶
};

const getBucketEnv = (): string => {
    const BUCKETENVMap: any = {
        uat: Environment.IS_UAT || Environment.IS_LOCAL,
        prd: Environment.IS_PROD
    };

    for (const key in BUCKETENVMap) {
        if (BUCKETENVMap[key]) {
            return key;
        }
    }
    return 'prd';
};

const BUCKET_ENV = getBucketEnv();

const UPLOAD_PATH = '/news-upload/api/v1/file';

const MAP_API: Record<string, Record<string, string>> = {
    LOCAL: {
        ADMIN: ORIGIN,
        HZ: ORIGIN,
        OPEN: ORIGIN,
        UP: ORIGIN + UPLOAD_PATH,
        MH: `${PROTOCOL}//${getMHost('UAT')}`,
        BUCKET: getBucket(false, 'UAT'),
        BUCKET_PRIVATE: getBucket(true, 'UAT')
    },
    UAT: {
        ADMIN: ORIGIN,
        HZ: `${PROTOCOL}//hz-uat.finsmart.sg`,
        OPEN: `${PROTOCOL}//open-uat.finsmart.sg`,
        UP: 'http://wj-uat.yxzq.com' + UPLOAD_PATH,
        MH: `${PROTOCOL}//${getMHost('UAT')}`,
        BUCKET: getBucket(false, 'UAT'),
        BUCKET_PRIVATE: getBucket(true, 'UAT')
    },
    PROD: {
        ADMIN: ORIGIN,
        HZ: `${PROTOCOL}//hz.finsmart.sg`,
        OPEN: `${PROTOCOL}//open.finsmart.sg`,
        UP: 'https://wj.yxzq.com' + UPLOAD_PATH, // 待废弃
        MH: `${PROTOCOL}//${getMHost('PROD')}`,
        BUCKET: getBucket(false, 'PROD'),
        BUCKET_PRIVATE: getBucket(true, 'PROD')
    }
};

// 验证期间，正式上线需要去掉，mercury 生产环境 HZ 使用 UAT 的配置
// if (SYSTEM.MERCURY && Environment.IS_PROD) {
//     console.log('change hz domain bucket')
//     MAP_API.PROD.HZ = `${PROTOCOL}//hz-uat.finsmart.sg`; // https页面下不能用http 浏览器安全策略限制
//     MAP_API.PROD.BUCKET = getBucket(false, 'UAT', appType); // 将 BUCKET 指向 UAT 的桶
//     MAP_API.PROD.BUCKET_PRIVATE = getBucket(true, 'UAT', appType); // 将 BUCKET 指向 UAT 的桶
// }
console.log('appType',appType)
console.log('MAP_API:', MAP_API);
console.log(' MAP_API[ENV]', MAP_API[ENV])

const API_BASE_URL = MAP_API[ENV];

export {
  API_BASE_URL,
  IS_FINSMART,
  IS_MTE,
  appType,
  ENV,
  BUCKET_ENV,
  SYSTEM
}

export default {
    MAP_API,
    IS_FINSMART,
    ...Environment,
    API_BASE_URL,
    ENV,
    BUCKET_ENV
};
