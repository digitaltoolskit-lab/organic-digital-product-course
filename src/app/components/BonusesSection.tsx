import { bonuses } from '../../reference-data'
import { num } from '../utils'

export default function BonusesSection() {
  return <section className="bg-[#091b35] px-4 py-10">
    <h2 className="mb-6 text-center text-2xl font-extrabold text-[#ffe3a4] sm:text-[32px]">30 Premium Bonuses</h2>
    <ol className="mx-auto grid max-w-[1140px] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{bonuses.map((name, i) => <li key={name} className="rounded-xl border border-blue-300/25 bg-[#152e52] p-3 text-sm font-semibold text-white sm:p-4"><span className="mb-1.5 block text-xs tracking-widest text-[#ffe3a4]">BONUS {num(i + 1)}</span>{name}</li>)}</ol>
  </section>
}
