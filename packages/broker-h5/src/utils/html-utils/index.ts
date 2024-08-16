// 是否ios环境
export const isIOS = /(ipad)|(iphone)/i.test(navigator.userAgent)
// 是否安卓环境
export const isAndroid = /android/i.test(navigator.userAgent)
export const isYouxinApp = /yxzq/i.test(navigator.userAgent)
export const isYouxinAndroid = /yxzq-android/i.test(navigator.userAgent)
export const isYouxinIos = /yxzq-ios/i.test(navigator.userAgent)
export const isWeixin = /micromessenger/i.test(navigator.userAgent)

// 获取APP设置userAgent中的值
export const getUaValue = (key: string) => {
  function getUrlParam(name: any) {
    const RegExpObject = new RegExp(
      '[?&]' + encodeURIComponent(name) + '=([^&|#]*)'
    )
    if ((name = RegExpObject.exec(window.location.href)))
      return decodeURIComponent(name[1])
  }

  const reg = new RegExp(`(^|\\s)${key}\\/[^\\s]+`)
  const match = navigator.userAgent.match(reg)
  let value = match ? match[0].split('/')[1] : getUrlParam(key)
  value = value || ''
  return value
}

export const isSgApp = getUaValue('overseaType') === 'sg' //判断是否是sg的app

// 是否关闭美股交易，0：不关闭，1：关闭 默认不关闭
const usStockTradeCloseValue = getUaValue('usStockTradeClose')

export const usStockTradeClose = usStockTradeCloseValue === '1'

const appType = getUaValue('appType')

export const channelId = getUaValue('channelId') || ''

export const appVersion = getUaValue('appVersion')

// 来自客户端信息
export const platform = getUaValue('platform')

// 是否是盈立证券PC端打开
export const isYingliPc = platform === 'yl-pc'

export const BROKER_TYPE_MAP: any = {
  1001: 'mte',
  1002: 'mercury',
  1003: 'ta',
}
// 获取券商类型 在app内获取ua里的 ua没有则获取路由里的 不在app内则获取hostname里是否有对应券商简称
function getBrokerType() {
  const hostname = window.location.hostname
  const isLocal = !hostname.includes('feisima')
  if (appType || isLocal) {
    return BROKER_TYPE_MAP[appType] || 'mte'
  }
  const broker = hostname.split('.')[0]
  return Object.values(BROKER_TYPE_MAP).includes(broker) ? broker : 'mte'
}
export const brokerType = getBrokerType()

const langMap = new Map([
  ['1', 'zhCHS'],
  ['2', 'zhCHT'],
  ['3', 'en'],
  ['4', 'ms'],
  ['5', 'th'],
  ['6', 'ja'],
])

export let lang = langMap.get(getUaValue('langType')) || 'zhCHS'
// lang设置默认值
if (langMap.get(getUaValue('langType'))) {
  lang = langMap.get(getUaValue('langType')) || 'en'
} else {
  lang = 'zhCHS'
}

// 设置标题
export const setTitle = (title: string) => {
  document.title = title
  if (/(ipad)|(iphone)/i.test(navigator.userAgent)) {
    const i = document.createElement('iframe')
    i.src = '/favicon.ico'
    i.style.display = 'none'
    i.onload = function () {
      setTimeout(function () {
        i.remove()
      })
    }
    document.body.appendChild(i)
  }
}

/**
 * 获取语言类型
 * @returns {string} 1简体, 2繁体,3英文,4马来语
 */
export const getLangType = () => {
  return getUaValue('langType') || '2'
}

/**
 * 获取股票涨跌颜色类型
 * @returns {string} 1红涨绿跌，2绿涨红跌；默认大陆：红涨绿跌， 港版：绿涨红跌
 */
export const getStockColorType = () => {
  const lang = getLangType()
  return getUaValue('stockColorType') || (+lang === 1 ? '1' : '2')
}

/**
 * 获取app版本（大陆版/港版）
 * @returns {string|string} 1大陆版，2港版
 */
export const getAppType = () => {
  return getUaValue('appType') || '2'
}
