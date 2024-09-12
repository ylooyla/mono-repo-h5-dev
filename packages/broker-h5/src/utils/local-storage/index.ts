/**
 * 使用 html5 提供的 localStorage来缓存数据
 **/
const SPLIT_STR = '@'
const localStorage = window.localStorage

type DataType = 'number' | 'boolean' | 'object' | 'default'

interface DataProcessMapping {
  [key: string]: {
    save: (data: any) => string | number | boolean
    parse: (data: string) => any
  }
}

const DATA_PROCESS_MAPPING: DataProcessMapping = {
  number: {
    save: (data: number): number => data,
    parse: (data: string): number => Number.parseFloat(data),
  },
  boolean: {
    save: (data: boolean): boolean => data,
    parse: (data: string): boolean => JSON.parse(data),
  },
  object: {
    save: (data: object): string => JSON.stringify(data),
    parse: (data: string): object => JSON.parse(data),
  },
  default: {
    save: (data: any): any => data,
    parse: (data: string): any => data,
  },
}

function getProcess(type: DataType) {
  return DATA_PROCESS_MAPPING[type] || DATA_PROCESS_MAPPING.default
}

export default {
  get(key: string): any {
    try {
      const stringData = localStorage.getItem(key)
      if (stringData) {
        const dataArray = stringData.split(SPLIT_STR)
        let data
        const now = Date.now()
        if (dataArray.length > 2 && Number(dataArray[2]) < now) {
          // 缓存过期
          localStorage.removeItem(key)
          return null
        } else {
          const value = decodeURIComponent(dataArray[1])
          data = getProcess(dataArray[0] as DataType).parse(value)
          return data
        }
      }
    } catch (e) {
      console.log(e)
    }
    return null
  },
  put(key: string, value: any, expired?: number): void {
    // expired 过期时间 单位天 默认是100 上线测试没问题替换旧的设值
    const type: DataType = typeof value as DataType
    const process = getProcess(type)
    let storedValue = type + SPLIT_STR + encodeURIComponent(process.save(value))
    if (expired) {
      // 默认不传 不过期
      const time = expired * 24 * 60 * 60 * 1000 + new Date().getTime()
      storedValue += SPLIT_STR + time
    }
    localStorage.setItem(key, storedValue)
  },
  clear(): void {
    localStorage.clear()
  },
  remove(key: string): void {
    localStorage.removeItem(key)
  },
}
