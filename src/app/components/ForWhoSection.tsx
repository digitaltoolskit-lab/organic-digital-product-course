import { audience } from '../../reference-data'
import BuyButton from './BuyButton'
import IconCard from './IconCard'

export default function ForWhoSection() {
  return <section className="bg-sand px-4 pt-12 text-center">
    <span className="inline-block rounded-full border border-green-200 bg-green-50 px-5 py-2 text-xs font-bold tracking-[.16em] text-green-800 uppercase">Made for you</span>
    <h2 className="mt-4 font-display text-[28px] font-extrabold sm:text-[42px]">Who Is This Bundle <em className="text-[#2e7d32]">For?</em></h2>
    <p className="mx-auto mt-2 mb-8 max-w-[680px] text-sm text-slate-700 sm:text-base">If you see yourself in <b>even one</b> of these, this bundle was built for you — learn to sell digital products <b>organically</b>, step by step from zero, in <b>English + Hinglish</b>.</p>
    <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">{audience.map(item => <IconCard key={item.title} item={item} named />)}</div>
    <div className="mx-auto mt-8 max-w-[680px] rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-900"><h3 className="mb-2 font-bold">🚫 Not for you if…</h3><ul className="grid gap-1"><li>You want overnight money without doing any work</li><li>You won't spend 30–60 minutes a day applying what you learn</li><li>You only want paid ads (our main focus is organic growth)</li></ul></div>
    <BuyButton />
  </section>
}
