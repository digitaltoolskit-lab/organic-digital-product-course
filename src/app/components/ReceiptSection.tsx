import { checkoutHref } from "../../Checkout";
import { books, bonuses } from "../../reference-data";
import { num, price } from "../utils";
import BuyButton from "./BuyButton";
import ReceiptPrinter from "./ReceiptPrinter";

export default function ReceiptSection() {
  const date = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());
  const lines = [
    {
      title: "Main Product",
      caption: "20 PDF eBooks · English + Hinglish",
      items: books.map((book) => [book.billTitle, book.price]),
    },
    {
      title: "Premium Bonuses",
      caption: "30 bonuses · included free",
      items: bonuses.map(({ name }) => [name, "FREE"]),
    },
  ];
  return (
    <section className="overflow-clip bg-sand pt-10 sm:px-4 sm:pt-14">
      <ReceiptPrinter>
        <div className="relative rounded-t-sm bg-white px-2.5 pt-6 pb-10 sm:px-5">
          <header className="text-center">
            <p className="text-xs font-semibold tracking-[3px] text-[#2e7d32] uppercase">
              Digital Product Selling
            </p>
            <h2 className="my-1 text-2xl font-extrabold tracking-[2px] uppercase sm:text-[30px]">
              Order Bill
            </h2>
            <p className="text-sm text-slate-600">
              Organic Selling System · 2026–27 Edition · English + Hinglish
            </p>
          </header>
          <div className="mt-4 mb-3.5 flex flex-wrap justify-between gap-2 border-y border-dashed border-slate-300 py-2.5 text-sm text-slate-700">
            <span>
              Item: <b>Complete Bundle</b>
            </span>
            <span>
              Date: <b>{date}</b>
            </span>
          </div>
          {lines.map(({ title, caption, items }, group) => (
            <div key={title}>
              <h3
                className={`mt-3.5 mb-0.5 flex flex-wrap items-center justify-between gap-x-2 rounded px-3 py-2 text-xs font-bold ${group ? "bg-orange-50 text-orange-900" : "bg-green-50 text-green-900"}`}
              >
                <span className="tracking-[1px] uppercase">{title}</span>
                <span className="font-semibold">{caption}</span>
              </h3>
              <ol>
                {items.map(([name, amount], i) => (
                  <li
                    key={name}
                    className="grid grid-cols-[20px_1fr_auto] items-center gap-[7px] border-b border-dashed border-slate-200 py-2 text-sm text-slate-800 sm:grid-cols-[26px_1fr_auto] sm:gap-2.5"
                  >
                    <span className="text-xs text-slate-600">{num(i + 1)}</span>
                    <span>{name}</span>
                    <b
                      className={
                        group
                          ? "rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-extrabold text-green-800"
                          : ""
                      }
                    >
                      {amount}
                    </b>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <dl className="mt-4 border-t-2 border-[#1a1a2e] pt-3 text-sm text-slate-700">
            {[
              ["Total value of 20 eBooks", "₹6,280"],
              ["30 Premium Bonuses", "FREE"],
              ["You save", "₹6,081"],
            ].map(([label, value], i) => (
              <div key={label} className="flex justify-between gap-2.5 py-[5px]">
                <dt>{label}</dt>
                <dd
                  className={
                    i ? "font-bold text-green-800" : "font-semibold text-slate-600 line-through"
                  }
                >
                  {value}
                </dd>
              </div>
            ))}
            <div className="relative mt-2.5 flex items-center justify-between rounded-lg bg-[#1a1a2e] px-4 py-3.5 text-white">
              <dt className="font-bold tracking-[1.5px] uppercase">You pay today</dt>
              <dd className="text-[28px] font-extrabold text-green-300">
                <a
                  href={checkoutHref}
                  aria-label={`You pay today ${price}, go to checkout`}
                  className="after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-green-400"
                >
                  {price}
                </a>
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-center text-sm text-slate-600">
            One-time price · Digital bundle · No payments are collected in the preview
          </p>
        </div>
      </ReceiptPrinter>
      <BuyButton />
    </section>
  );
}
