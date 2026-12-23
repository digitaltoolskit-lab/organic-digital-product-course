import { useEffect, useState } from 'react'
import { checkoutHref } from '../../Checkout'
import { price } from '../utils'

export default function StickyBuyBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500 && window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  return <aside aria-label="Buy now bar" hidden={!visible} className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-1.5 pb-[max(6px,env(safe-area-inset-bottom))] sm:px-3 sm:pb-2.5">
    <div className="pointer-events-auto mx-auto flex max-w-[960px] flex-row items-center justify-between gap-2 rounded-[14px] border border-orange-400/45 bg-linear-to-b from-[#141414] to-[#0b0b0b] p-2 text-left text-white shadow-[0_-6px_30px_#0006] sm:gap-[18px] sm:rounded-[18px] sm:py-2.5 sm:pr-2.5 sm:pl-5">
      <div className="min-w-0 flex-1 text-[11px] leading-tight font-bold sm:text-sm"><p className="sm:hidden">🌱 20 eBooks · 30 Bonuses</p><p className="hidden sm:block">🌱 Sell organically · 20 eBooks <b className="text-orange-300">(English + Hinglish)</b> + 30 Premium Bonuses</p><p className="mt-0.5 hidden text-xs font-normal text-slate-300 sm:block">One-time {price} · Lifetime access</p></div>
      <a href={checkoutHref} className="relative flex min-h-11 w-[158px] shrink-0 flex-col justify-center rounded-xl bg-linear-to-b from-[#ffa53d] to-[#f27507] px-2 py-1.5 text-center text-[13px] leading-tight font-extrabold text-[#1a0b00] shadow-[0_10px_26px_-10px_#ff8a1fe6] transition-transform hover:-translate-y-0.5 focus-visible:outline-white sm:min-h-[58px] sm:w-full sm:min-w-0 sm:max-w-[470px] sm:flex-1 sm:px-[22px] sm:py-3 sm:text-[17px]"><span className="absolute -top-2.5 right-2.5 hidden rounded-full border border-amber-500 bg-amber-200 px-2 py-px text-xs tracking-wide uppercase sm:block">⚡ Instant access</span><span className="sm:hidden">Get Instant Access</span><span className="hidden sm:inline lg:hidden">Get Access Now</span><span className="hidden lg:inline">🎁 Gift Yourself an Organic Digital Product Business</span><span className="mt-0.5 text-sm">Only {price} →</span></a>
    </div>
  </aside>
}
