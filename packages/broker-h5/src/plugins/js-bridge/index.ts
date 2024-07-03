/* eslint-disable */
// @ts-nocheck // 当前文件取消ts校验
import { isIOS, isAndroid, isYouxinApp } from '../../utils/html-utils'
const jsBridge = {
    isYouxinApp,
    // 友信APP离线环境
    isOfflineYouxinApp: isYouxinApp && location.protocol === 'file:',
    // app类型 友信智投 Or uSmart
    hasBridge: isYouxinApp,
    /**
     * 调用app方法 注册全局事件
     * @param event：事件名称
     * @param data：json数据
     * @param successCallBack: 主动设置成功回掉
     * @param failCallBack: 主动设置失败回掉
     * @returns {Promise<object>}
     */
    callAppNoPromise (event: string, data = {}, successCallBackName: string, failCallBackName: string) {
        if (!this.isYouxinApp) {
            return
        }
        // 安卓
        if (isAndroid) {
            data = JSON.stringify(data)
            window.JSActionBridge.handlerAction(
                event,
                data,
                successCallBackName,
                failCallBackName
            )
        }
        // ios
        if (isIOS) {
            window.webkit.messageHandlers.JSActionBridge.postMessage({
                method: 'handlerAction',
                data: {
                    actionEvent: event,
                    paramsJsonValue: data,
                    successCallback: successCallBackName,
                    errorCallback: failCallBackName
                }
            })
        }
    },
    /**
     * 调用app方法
     * @param event：事件名称
     * @param data：json数据
     * @param successCallBack: 主动设置成功回掉
     * @param failCallBack: 主动设置失败回掉
     * @returns {Promise<object>}
     */
    callApp (event: string, data = {}): any {
        return new Promise((resolve, reject) => {
            if (!this.hasBridge) {
                // eslint-disable-next-line prefer-promise-reject-errors
                resolve('not in youxin app')
                return
            }

            // 设置回调方法
            const callbackKey =
                Date.now() + '' + Math.floor(Math.random() * 100000)
            window.callBackList = window.callBackList || []
            window.callBackList.push(callbackKey)
            const successName = `s${callbackKey}`
            const failName = `f${callbackKey}`
            window[successName] = function (data: string) {
                isAndroid && (data = JSON.parse(data))
                if (data.code === -1) {
                    reject(data)
                } else {
                    resolve(data.data)
                }
                // delete window[successName]
                // delete window[failName]
            }
            window[failName] = function (err: string) {
                isAndroid && (err = JSON.parse(err))
                reject(err)
                // delete window[successName]
                // delete window[failName]
            }
            // 安卓
            if (isAndroid) {
                data = JSON.stringify(data)
                window.JSActionBridge.handlerAction(
                    event,
                    data,
                    successName,
                    failName
                )
            }

            // ios
            if (isIOS) {
                window.webkit.messageHandlers.JSActionBridge.postMessage({
                    method: 'handlerAction',
                    data: {
                        actionEvent: event,
                        paramsJsonValue: data,
                        successCallback: successName,
                        errorCallback: failName
                    }
                })
            }
        })
    },

    /**
     * 注册app调用的方法
     * @param fnName
     * @param fn
     */
    registerFn (fnName: string, fn: { (data: any): void; (data: any): void; (arg0: any): void }) {
    // if (!this.hasBridge) {
    //     return
    // }

        if (typeof fnName !== 'string') {
            throw TypeError('Illegal fnName: Not an string')
        }
        if (typeof fn !== 'function') {
            throw TypeError('Illegal fn: Not an function')
        }

        window[fnName] = function (data: string) {
            if (isIOS) {
                fn(data)
            }
            if (isAndroid) {
                data = data || '{}'
                fn(JSON.parse(data))
            }
        }
    },

    /**
     * 注销app调用方法
     * @param fnName
     */
    unregisterFn (fnName: string | number) {
        if (typeof fnName !== 'string') {
            throw TypeError('Illegal fnName: Not an string')
        }

        delete window[fnName]
    },

    /**
     * 跳转至app模块
     * @param url
     * @param isWaitingResult
     * @returns {*|Promise<Object>}
     */
    gotoNativeModule (url: string, isWaitingResult = false) {
        if (this.isYouxinApp) {
            this.callApp('goto_native_module', {
                url,
                isWaitingResult
            })
        }
    },

    /**
     * 在APP内新打开
     * @param url
     * @param titleBarVisible
     * @param title
     */
    gotoNewWebview (url: string | number | boolean, titleBarVisible = true, title = '') {
        if (this.isYouxinApp) {
            this.gotoNativeModule(
                `usmart-goto://webview?url=${encodeURIComponent(
                    url
                )}&titleBarVisible=${titleBarVisible}&title=${title}`
            )
        } else {
            window.location.href = url
        }
    },

    /**
     * 跳转客服页面
     */
    gotoCustomerService () {
        this.callApp('command_contact_service')
    },

    /**
     * 监控页面活动状态
     * @param activated
     * @param deactivated
     */
    watchPageActivity (activated: (arg0: any) => void, deactivated: (arg0: any) => void) {
        const successCallBackName =
            'command_watch_activity_status_success_callback'
        const failCallBackName = 'command_watch_activity_status_fail_callback'
        const successCallBack = window[successCallBackName]
        const failCallBack = window[successCallBackName]

        this.registerFn(successCallBackName, function (data: string) {
            if (
                Object.prototype.toString.apply(successCallBack) ===
                '[object Function]'
            ) {
                successCallBack(data)
            }

            try {
                console.log(data, 'visible')

                if (typeof data === 'string') {
                    data = JSON.parse(data)
                }

                if (data.data.status === 'visible') {
                    activated(data)
                } else {
                    deactivated(data)
                }
            } catch (e) {
                console.log(successCallBackName, e)
            }
        })

        this.registerFn(failCallBackName, function (data: any) {
            if (
                Object.prototype.toString.apply(failCallBack) ===
                '[object Function]'
            ) { failCallBack(data) }

            console.log(failCallBackName, data)
        })

        this.callAppNoPromise(
            'command_watch_activity_status',
            {},
            successCallBackName,
            failCallBackName
        )
    },

    /**
     * 获取app用户信息，防止多次获取
     * @param needRenew 是否需要再次更新
     * @returns {*|Promise<Object>}
     */
    _appUser: {
        _loaded: false, // 是否从APP加载过数据，该字段不是从app中获取
        userName: '',
        phoneNum: '',
        trade_token: '',
        userId: '',
        userToken: '', // 用户token，没有则代表未登录
        openedAccount: false, // 用户是否开户
        tradePassword: false, // 用户是否设置过交易密码
        invitationCode: '', // 用户邀请码
        hkQuoteLevel: 0, // 港股行情权限：0-延时、1-BMP（需手动刷新）、3-level2（实时）
        usQuoteLevel: 0 // 美股行情权限：0-延时、2-level1（实时）
    },
    getAppUser (needRenew: any) {
        return new Promise(resolve => {
            if (!this.isYouxinApp) {
                resolve(this._appUser)
            }
            if (needRenew || !this._appUser._loaded) {
                this.callApp('get_user_info').then(res => {
                    this._appUser = res
                    this._appUser._loaded = true
                })
            }
            resolve(this._appUser)
        })
    },
    /**
     * 分享
     * @param options
     * @param options.shareType：      分享类型（freedom、wechat_friend、wechat_friends_circle、whatsapp、facebook、twitter、messenger、qq、weibo、wx_mini_program）
     * @param options.title
     * @param options.description
     * @param options.pageUrl：        页面url
     * @param options.overseaPageUrl： 主要用于facebook、facebook messenger、Twitter. 如果overseaPageUrl为空，则使用pageUrl替换yxzq.com为usmart。
     * @param options.thumbUrl：       缩略图（也可以没有，没有就使用默认的Icon进行分享）
     * @param options.wxUserName：     类型为小程序时才需要传，小程序的原始id
     * @param options.wxPath：         类型为小程序时才需要传，小程序的path
     * @param options.withShareTicket：类型为小程序时才需要传，boolean 是否使用带shareTicket的分享
     * @param options.miniProgramType：类型为小程序时才需要传，小程序的类型，正式版：0(默认)，测试版：1，体验版：2
     * @returns {*|Promise<Object>}
     */
    _originUrl: '', // 单页中短链接可能会变
    _shortUrl: '',
    share () {
        return new Promise<void>(resolve => {
            resolve()
        })
    }

}
export { jsBridge }
