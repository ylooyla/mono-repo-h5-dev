// 是否ios环境
export const isIOS = /(ipad)|(iphone)/i.test(navigator.userAgent)
// 是否安卓环境
export const isAndroid = /android/i.test(navigator.userAgent)
export const isYouxinApp = /yxzq/i.test(navigator.userAgent)
export const isYouxinAndroid = /yxzq-android/i.test(navigator.userAgent)
export const isYouxinIos = /yxzq-ios/i.test(navigator.userAgent)
export const isWeixin = /micromessenger/i.test(navigator.userAgent)
export const isSg =
  window.location.host.indexOf('usmartsg') > -1 ||
  window.location.host.indexOf('usmartbrokers') > -1 ||
  window.location.host.indexOf('global.usmartsecurities') > -1

// app类型
enum APP_TYPE {
  MAINLAND_APP = 1,
  HK_APP = 2,
  PRO_APP = 5,
  SG_APP = 12,
}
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

const appTypeRs = getUaValue('appType')

export const channelId = getUaValue('channelId') || ''

export const appVersion = getUaValue('appVersion')

// 来自客户端信息
export const platform = getUaValue('platform')

// 是否是盈立证券PC端打开
export const isYingliPc = platform === 'yl-pc'

// alert(langTypeRS)
export const appType = {
  // 大陆app 友信智投
  Ch: appTypeRs === '1',
  // 香港App uSsmart
  Hk: appTypeRs === '2',
  // 高端版app
  Pro: +appTypeRs === APP_TYPE.PRO_APP,
  // SG APP
  Sg: +appTypeRs === APP_TYPE.SG_APP,
}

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
  if (isSg) {
    lang = 'en'
  } else {
    lang = 'zhCHS'
  }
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
