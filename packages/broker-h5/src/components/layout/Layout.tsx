import { useEffect } from 'react'
import { isIOS } from '../../utils/html-utils'

export default function Layout(props: any) {
  useEffect(() => {
    const clear = async () => {
      if (isIOS) {
        const elWrapper = document.querySelector('.main-wrapper')
        const BScroll = await import('better-scroll')
        if (elWrapper !== null) {
          new BScroll.default(elWrapper as HTMLElement, {
            scrollY: true,
            bounce: false,
            click: true,
            autoBlur: props.autoBlurFlag,
          })
        }
      }
    }
    clear()
  })
  return (
    <div className="smart-layout">
      <header>{props.header}</header>
      <main className="main-wrapper">{props.main}</main>
      <footer className="layout-footer">{props.footer}</footer>
    </div>
  )
}
