import { useState } from "react";

const fields = {
  price: ["Selling price", 299, 2000],
  sales: ["Daily sales", 5, 100],
  budget: ["Daily ad budget", 500, 5000],
  cpa: ["Ad cost per sale", 100, 500],
  goal: ["Monthly profit goal", 30000, 200000],
  fee: ["Payment fee", 2.36],
  refund: ["Refund rate", 0],
  fixed: ["Monthly expenses", 500],
} as const;
type Field = keyof typeof fields;
const modes = ["Organic", "Paid ads", "Income goal"];
const inputs: Field[][] = [
  ["price", "sales"],
  ["price", "budget", "cpa"],
  ["goal", "price", "cpa"],
];
const extras: Field[] = ["fee", "refund", "fixed"];
const periods = ["Daily", "Monthly", "Yearly"];
const initial = Object.fromEntries(
  Object.entries(fields).map(([key, [, value]]) => [key, String(value)]),
) as Record<Field, string>;
const number = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const money = (n: number) => (n < -0.005 ? "−" : "") + "₹" + number(Math.abs(n));

export default function ProfitCalculator() {
  const [mode, setMode] = useState(0);
  const [period, setPeriod] = useState(1);
  const [values, setValues] = useState(initial);
  const [expanded, setExpanded] = useState(false);
  const [detail, setDetail] = useState(false);
  const days = [1, 30, 365][period];
  const value = (key: Field) => Number(values[key]);
  const min = (key: Field) =>
    key === "price" || key === "goal" || (key === "cpa" && mode === 1) ? 1 : 0;
  const percent = (key: Field) => key === "fee" || key === "refund";
  const max = (key: Field) => (percent(key) ? 100 : 10000000);
  const invalid = [...inputs[mode], ...extras].find((key) => {
    const n = value(key);
    return (
      !values[key] ||
      n < min(key) ||
      n > max(key) ||
      (key === "sales" ? !Number.isInteger(n) : Math.abs(n * 100 - Math.round(n * 100)) > 0.000001)
    );
  });
  const adCost = mode === 0 ? 0 : value("cpa");
  const unit = value("price") * (1 - (value("fee") + value("refund")) / 100) - adCost;
  const target = unit > 0 ? Math.ceil((value("goal") + value("fixed")) / unit - 1e-10) : 0;
  const count =
    days *
    (mode === 0 ? value("sales") : mode === 1 ? value("budget") / (adCost || 1) : target / 30);
  const gross = count * value("price");
  const ads = count * adCost,
    fees = (gross * value("fee")) / 100,
    refunds = (gross * value("refund")) / 100,
    fixed = (value("fixed") * days) / 30;
  const costs = ads + fees + refunds + fixed,
    profit = gross - costs;
  const loss = profit < -0.005;
  const breakdown = [
    ["Gross revenue", money(gross)],
    ["Ad spend", money(ads)],
    ["Payment fees", money(fees)],
    ["Refunds", money(refunds)],
    ["Expenses", money(fixed)],
    ["Total costs", money(costs)],
    ["Profit per sale", count ? money(profit / count) : "—"],
    ["Margin", gross ? number((100 * profit) / gross) + "%" : "—"],
    ...(ads ? [["Return on ad spend", number(gross / ads) + "×"]] : []),
  ];
  function field(key: Field) {
    const [label, , limit] = fields[key];
    const id = "profit-" + key;
    const update = (v: string) => setValues((old) => ({ ...old, [key]: v }));
    return (
      <div key={key}>
        <div className="flex items-center justify-between gap-1">
          <label className="text-[13px] font-semibold" htmlFor={id}>
            {label}
          </label>
          <div className="flex h-9 w-[108px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-sm text-slate-500 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100">
            {!percent(key) && key !== "sales" && "₹"}
            <input
              id={id}
              type="number"
              inputMode={key === "sales" ? "numeric" : "decimal"}
              min={min(key)}
              max={max(key)}
              step={key === "sales" ? 1 : 0.01}
              value={values[key]}
              onChange={(e) => update(e.target.value)}
              aria-invalid={invalid === key}
              className="min-w-0 flex-1 appearance-none text-right text-base! font-bold text-navy outline-none! [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
            {percent(key) && "%"}
          </div>
        </div>
        {limit && (
          <input
            type="range"
            aria-label={label + " slider"}
            min={min(key)}
            max={Math.max(limit, Math.ceil(value(key)))}
            value={value(key)}
            onChange={(e) => update(e.target.value)}
            className="block h-7 w-full cursor-pointer accent-[#16834e]"
          />
        )}
      </div>
    );
  }
  return (
    <section
      aria-labelledby="profit-heading"
      className="bg-linear-to-b from-sand to-white px-3 py-5 font-inter text-navy"
    >
      <div className="mx-auto max-w-[800px] rounded-[22px] border border-slate-200 bg-white p-3.5 shadow-[0_14px_40px_-20px_#10263b40] sm:p-5">
        <div className="mb-3 flex items-center gap-2">
          <svg
            aria-hidden="true"
            className="size-9 shrink-0 rounded-xl bg-green-100 p-2 text-green-800"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <rect x="4" y="2" width="16" height="20" rx="3" />
            <path d="M8 7h8M8 12h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1" />
          </svg>
          <h2
            id="profit-heading"
            className="font-sans text-[clamp(15px,4.25vw,21px)]! leading-tight font-bold"
          >
            Product profit calculator
          </h2>
          <button
            type="button"
            className="ml-auto cursor-pointer py-2 text-xs! font-semibold text-green-800 hover:underline"
            onClick={() => {
              setMode(0);
              setPeriod(1);
              setValues(initial);
              setExpanded(false);
              setDetail(false);
            }}
          >
            Reset
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-2 md:gap-5">
          <div>
            <div
              role="group"
              aria-label="Sales mode"
              className="mb-3 grid grid-cols-[1fr_1fr_1.2fr] rounded-xl bg-slate-100 p-1"
            >
              {modes.map((name, i) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={mode === i}
                  onClick={() => {
                    if (i === 1 && value("cpa") < 1) setValues({ ...values, cpa: initial.cpa });
                    setMode(i);
                  }}
                  className="cursor-pointer rounded-lg py-2.5 text-xs! font-bold text-slate-600 transition-colors aria-pressed:bg-[#157748] aria-pressed:text-white aria-pressed:shadow-sm"
                >
                  {name}
                </button>
              ))}
            </div>
            {inputs[mode].map(field)}
            {mode === 2 && (
              <p className="mb-2 text-xs! text-slate-600">Set ad cost to ₹0 for organic sales.</p>
            )}
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
              className="flex w-full cursor-pointer items-center justify-between border-t border-slate-100 pt-2 text-xs! font-semibold text-slate-600"
            >
              Fees, refunds &amp; expenses{" "}
              <span aria-hidden="true" className="text-lg text-green-800">{expanded ? "−" : "+"}</span>
            </button>
            {expanded && (
              <div className="mt-2 grid gap-2">
                {extras.map(field)}
                <p className="text-xs! text-slate-500">
                  Fees apply to all payments, including refunds. Expenses are spread over 30 days.
                </p>
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center rounded-2xl bg-linear-to-br from-[#102e37] to-[#0a162c] p-4 text-white">
            <div
              role="group"
              aria-label="Estimate period"
              className="grid grid-cols-3 rounded-lg bg-black/25 p-1"
            >
              {periods.map((name, i) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={period === i}
                  onClick={() => setPeriod(i)}
                  className="cursor-pointer rounded-md py-1.5 text-xs! font-semibold text-slate-300 transition-colors aria-pressed:bg-white/15 aria-pressed:text-white"
                >
                  {name}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-3">
              {invalid ? (
                <p className="text-sm text-orange-200">
                  {fields[invalid][0]} must be between {number(min(invalid))} and{" "}
                  {number(max(invalid))}
                  {invalid === "sales" ? " in whole sales" : " with up to two decimals"}.
                </p>
              ) : mode === 2 && !target ? (
                <p className="text-sm text-orange-200">
                  Your costs use up the selling price. Raise the price or lower costs to reach your
                  goal.
                </p>
              ) : (
                <>
                  <p className="text-xs! font-medium text-slate-300">
                    {periods[period]} {loss ? "loss" : "profit"} before tax
                  </p>
                  <output
                    className={
                      "block py-1 text-[30px] leading-tight font-extrabold tracking-tight break-all " +
                      (loss ? "text-rose-300" : "text-emerald-300")
                    }
                  >
                    {money(profit)}
                  </output>
                  <p className="text-[13px]">
                    {number(count)} sales · {money(gross)} revenue
                  </p>
                  {mode === 2 && (
                    <p className="mt-1 text-xs! text-emerald-200">
                      Target {number(target)} sales/month · {number(target / 30)}/day
                    </p>
                  )}
                  <button
                    type="button"
                    aria-expanded={detail}
                    onClick={() => setDetail(!detail)}
                    className="mt-3 flex w-full cursor-pointer justify-between border-t border-white/15 pt-2 text-xs! font-semibold text-emerald-200"
                  >
                    {detail ? "Hide breakdown" : "View breakdown"}
                    <span aria-hidden="true">{detail ? "−" : "+"}</span>
                  </button>
                  {detail && (
                    <dl className="mt-2 space-y-1 text-xs!">
                      {breakdown.map(([label, amount]) => (
                        <div key={label} className="flex justify-between gap-2">
                          <dt className="text-slate-300">{label}</dt>
                          <dd className="break-all">{amount}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-[11px]! text-slate-500">
          Estimates only · {values.fee || 0}% fee · {values.refund || 0}% refunds ·{" "}
          {money(value("fixed"))}/month expenses
        </p>
      </div>
    </section>
  );
}

