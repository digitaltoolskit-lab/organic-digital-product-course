import { checkoutHref, offerPrice } from '../../Checkout'

const price = `₹${offerPrice}`

export default function BuyButton({ learning = false }: { learning?: boolean }) {
  return <div className="px-3.5 pt-7 pb-8 text-center sm:px-4 sm:pt-[34px] sm:pb-[38px]">
    <a href={checkoutHref} className="relative mx-auto flex w-full max-w-max flex-col items-center gap-0.5 overflow-hidden rounded-[60px] border-2 border-green-300 bg-[linear-gradient(135deg,#218148,#15773b_55%,#12642f)] px-5 py-3.5 text-white shadow-[0_12px_30px_#16a34a60] transition-transform hover:-translate-y-0.5 focus-visible:outline-green-800 sm:px-[54px] sm:py-4">
      <span className="text-lg leading-tight font-extrabold sm:text-[21px]">{learning ? '🔥 Get Instant Access Now at' : '🔥 Buy Now at'} <strong className="text-[22px] text-yellow-200 sm:text-[26px]">{price}</strong></span>
      <span className="text-sm font-medium text-green-50">🌱 Organic selling system · 20 eBooks + 30 Bonuses</span>
    </a>
    <p className="mt-3 text-sm font-medium text-slate-600">Checkout preview • One-time price • {learning ? 'English + Hinglish' : 'Digital bundle'}</p>
  </div>
}
