import { useRef, useState } from 'react'
import { books } from '../../reference-data'
import { checkoutHref } from '../../Checkout'
import { price } from '../utils'
import Arrow from './Arrow'

const coverRows = [[20, 2, 4, 10, 16, 15, 5, 6, 9, 3], [1, 17, 13, 12, 14, 11, 18, 8, 7, 19]]
const coverImages = import.meta.glob<string>('../../../HD-*.png', { eager: true, import: 'default', query: '?url' })
const coverFilesByBook = [
  '../../../HD-16-Blueprint.png',
  '../../../HD-05-Instagram.png',
  '../../../HD-03-Facebook-Ads.png',
  '../../../HD-06-YouTube.png',
  '../../../HD-00-WhatsApp-Telegram.png',
  '../../../HD-01-Email-Marketing.png',
  '../../../HD-18-Sales-Funnel.png',
  '../../../HD-19-Copywriting.png',
  '../../../HD-02-Digital-Products.png',
  '../../../HD-07-Pinterest.png',
  '../../../HD-11-AI-Tools.png',
  '../../../HD-13-Templates.png',
  '../../../HD-14-Ebook.png',
  '../../../HD-12-Online-Course.png',
  '../../../HD-09-LinkedIn.png',
  '../../../HD-08-Reddit.png',
  '../../../HD-15-Without-Website.png',
  '../../../HD-10-Automation.png',
  '../../../HD-17-Scaling.png',
  '../../../HD-04-Content-Ideas.png',
] as const
const stats = [['20', 'Ebooks'], ['2', 'Languages: English + Hinglish'], ['1,000+', 'Content ideas'], ['30', 'Extra Premium Bonuses']]

function BundleOverview() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const startWithSound = async () => {
    const video = videoRef.current
    if (!video) return

    video.muted = false
    video.volume = 1
    try {
      await video.play()
      setHasStarted(true)
    } catch {
      video.muted = true
      await video.play().catch(() => undefined)
    }
  }

  return <div className="order-4 mx-auto mt-1.5 mb-[22px] w-full max-w-[640px] overflow-hidden rounded-[20px] border border-blue-900 bg-[#091b35] p-2 text-white shadow-[0_22px_50px_#0f203533] md:col-start-2 md:row-start-1 md:row-span-4 md:my-auto">
    <div className="relative overflow-hidden rounded-[14px] bg-black">
      <video
        ref={videoRef}
        className="block aspect-video w-full object-contain will-change-transform [transform:translateZ(0)]"
        src={`${import.meta.env.BASE_URL}ProToolsKit_Sales_Video_v2.mp4`}
        poster={`${import.meta.env.BASE_URL}ProToolsKit_Video_Cover.png`}
        controls
        loop
        playsInline
        preload="auto"
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        disableRemotePlayback
        onContextMenu={event => event.preventDefault()}
        onDragStart={event => event.preventDefault()}
        onPlay={() => setHasStarted(true)}
        aria-label="Pro Tools Kit sales video"
      >
        Your browser does not support HTML5 video.
      </video>
      {!hasStarted && <button
        type="button"
        onClick={startWithSound}
        className="absolute inset-0 m-auto flex h-fit max-w-[calc(100%-32px)] items-center gap-2 rounded-xl border border-white/50 bg-[#0b1524]/92 px-3.5 py-2.5 text-xs font-bold text-white shadow-[0_18px_45px_#000b] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:bg-[#102b5a] focus-visible:outline-white sm:text-sm"
      >
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#4cbb17] text-base shadow-[0_0_22px_#4cbb1775]">🔊</span>
        <span className="text-left leading-tight">Sound On Karke<br />Dekhein</span>
      </button>}
    </div>
    <p className="px-2 pt-2 pb-1 text-center text-xs font-medium text-blue-100 sm:text-[13px]">3:11 min · Organic selling ka poora system samjhein</p>
    <a href="#bundle" className="flex min-h-11 items-center justify-between px-3 py-2 text-sm font-semibold text-white sm:px-4">Explore the full bundle <Arrow /></a>
  </div>
}

function CoverRows() {
  const [paused, setPaused] = useState(false)
  return <div className="group relative overflow-hidden pt-1.5 pb-[46px] text-center">
    <h2 className="px-5 text-[clamp(18px,2.2vw,26px)] leading-tight font-bold"><span className="text-[#2a780d]">Every ebook you need to sell organically</span> — one complete system</h2>
    <p className="mt-1.5 text-sm text-[#4a6140]">Hover to pause · available in English and Hinglish</p>
    <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="relative z-10 min-h-11 px-3 text-sm font-semibold text-[#356728] underline sm:sr-only sm:focus:not-sr-only">{paused ? 'Play cover rows' : 'Pause cover rows'}</button>
    <div className="relative pt-3 sm:pt-6 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-2 before:w-10 before:bg-linear-to-r before:from-[#f3faee] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-2 after:w-10 after:bg-linear-to-l after:from-[#f3faee] sm:before:w-[90px] sm:after:w-[90px]">
      <div className="-rotate-[1deg] sm:-rotate-[2.5deg]">
        {coverRows.map((row, index) => <div key={index} className={`flex w-max py-[9px] will-change-transform motion-safe:transform-gpu ${index ? 'motion-safe:animate-[cover-scroll-right_88s_linear_infinite]' : 'motion-safe:animate-[cover-scroll-left_80s_linear_infinite]'} group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]`} style={paused ? { animationPlayState: 'paused' } : undefined}>
          {[0, 1].map(copy => <div key={copy} aria-hidden="true" className="flex gap-[18px] pr-[18px]">{row.map(id => <img key={id} src={coverImages[coverFilesByBook[id - 1]]} alt="" width="360" height="508" loading="lazy" decoding="async" draggable="false" className="aspect-[5/7] w-[108px] flex-none rounded-[6px] bg-white object-contain shadow-[0_12px_24px_#152c4b55] sm:w-[144px]" />)}</div>)}
        </div>)}
      </div>
    </div>
  </div>
}

export default function HeroSection() {
  return <section aria-label="Digital Product Selling Master Guide" className="relative isolate overflow-hidden bg-[radial-gradient(900px_560px_at_85%_6%,#a0e4782e,transparent_62%),radial-gradient(700px_480px_at_6%_94%,#a0e47821,transparent_60%),linear-gradient(180deg,#fbfef9,#f5fbf0_55%,#fafdf7)] leading-[1.55] text-[#12300a] before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(#4cbb1715_1px,transparent_1px),linear-gradient(90deg,#4cbb1715_1px,transparent_1px)] before:bg-size-[56px_56px] before:mask-[radial-gradient(ellipse_at_50%_28%,black_25%,transparent_72%)]">
    <div className="bg-[#4cbb17] px-4 py-[11px] text-center text-xs font-bold tracking-[.17em] text-[#12300a] uppercase sm:text-[13px]">✦ Latest Edition 2026–27 ✦</div>
    <div className="mx-auto flex max-w-[1240px] flex-col px-[18px] pt-7 pb-2.5 md:grid md:grid-cols-[1.04fr_.96fr] md:gap-x-6 md:px-6 md:pt-9 md:pb-6 min-[1061px]:pt-[54px]">
      <div className="order-1 mb-[18px] ml-3 flex w-fit max-w-[calc(100%-12px)] items-center gap-2 rounded-full border border-[#4cbb1773] bg-[#4cbb171f] px-3.5 py-2 text-xs font-semibold tracking-[.07em] text-[#286d10] uppercase md:col-start-1 md:row-start-1"><span className="size-2 shrink-0 rounded-full bg-[#4cbb17]" />Organic-First · Ads Guides Included</div>
      <h1 className="order-2 mb-[18px] text-[clamp(30px,3.9vw,52px)] leading-[1.12] font-extrabold tracking-[-.02em] text-balance md:col-start-1 md:row-start-2">
        Ignore Paying for Ads to Sell Digital Products.
        <span className="relative mt-2.5 block pb-2 font-script text-[1.08em] leading-[1.25] font-normal tracking-normal text-[#2d8a0b] [-webkit-text-stroke:1px_#2a800e] after:absolute after:right-[8%] after:bottom-0 after:left-[1%] after:h-1.5 after:rounded-full after:bg-linear-to-r after:from-[#b9ec8f] after:to-[#4cbb17]">Start Selling Digital Products — <span className="rounded-lg bg-[linear-gradient(transparent_52%,#ffde59d9_52%,#ffde59d9_92%,transparent_92%)] px-[.12em] text-[#1d6e06] [-webkit-text-stroke:1.25px_#1d6e06]">Organically.</span></span>
      </h1>
      <p className="order-3 mb-[22px] max-w-[580px] text-[clamp(15px,1.4vw,17.5px)] leading-[1.65] text-[#4a6140] md:col-start-1 md:row-start-3">Your complete library of <strong className="text-[#12300a]">20 ebooks</strong> in <strong className="text-[#286d10]">English + Hinglish</strong>, plus <strong className="text-[#286d10]">30 premium bonuses</strong>. Our main focus is <strong className="text-[#12300a]">100% organic selling</strong> — traffic, trust and sales without paying for ads. Ads guides are included only as an <strong className="text-[#12300a]">optional</strong> extra, for when you want to scale.</p>
      <BundleOverview />
      <dl className="order-5 grid max-w-[600px] grid-cols-2 gap-y-3.5 rounded-[18px] border border-[#4cbb1752] bg-white/75 px-1 py-3.5 shadow-[0_10px_30px_#2e7d0e1a] min-[641px]:grid-cols-[auto_auto_auto_auto] min-[641px]:justify-start min-[641px]:py-4 md:col-start-1 md:row-start-4">
        {stats.map(([value, label], i) => <div key={label} className={`flex flex-col-reverse justify-end border-[#4cbb1752] px-5 py-0.5 md:px-3 lg:px-5 ${i === 2 ? 'min-[641px]:border-l' : i ? 'border-l' : ''}`}><dt className="mt-0.5 text-xs leading-snug text-[#4a6140]">{label}</dt><dd className="text-[clamp(22px,2.3vw,29px)] leading-[1.15] font-extrabold text-[#2a780d]">{value}</dd></div>)}
      </dl>
    </div>
    <div className="mx-auto max-w-[760px] px-[18px] pt-1 pb-[38px] text-center sm:pb-[46px]">
      <a href={checkoutHref} className="mx-auto flex max-w-[520px] items-center justify-between gap-4 rounded-[22px] bg-[#4cbb17] py-2.5 pr-2.5 pl-[22px] text-left text-[#102b07] shadow-[0_18px_50px_#4cbb1773,0_0_70px_#4cbb1747] transition-transform hover:-translate-y-1 sm:py-3 sm:pr-3 sm:pl-[34px]">
        <span><span className="block text-xs font-bold tracking-[.16em] uppercase">One-time payment</span><span className="block text-[clamp(22px,2.6vw,29px)] leading-[1.15] font-extrabold">Buy Now — {price}</span></span><span className="grid size-[50px] flex-none place-items-center rounded-2xl bg-[#0f2a07] text-[#6fd23a] sm:size-[58px]"><Arrow /></span>
      </a>
      <p className="mt-4 text-sm text-[#4a6140]">Digital bundle · Preview checkout</p>
    </div>
    <CoverRows />
  </section>
}
