import { useState } from "react";
import { faq } from "../../reference-data";
import BuyButton from "./BuyButton";

export default function FAQSection() {
  const [language, setLanguage] = useState<"Hinglish" | "English">("Hinglish");
  const english = language === "English";
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-[radial-gradient(circle_at_100%_0,#2ecc711c,transparent_45%),radial-gradient(circle_at_0_100%,#2ecc7114,transparent_45%)] px-2.5 pt-[46px] pb-5 sm:px-4 sm:pt-16 sm:pb-[30px]">
      <div className="mx-auto max-w-[760px]" lang={english ? "en" : "hi-Latn"}>
        <header className="mb-5 text-center">
          <span className="mb-3 inline-block rounded-full border border-green-200 bg-green-50 px-3.5 py-[5px] text-xs font-bold tracking-[1px] text-green-800">
            ❓ FAQ
          </span>
          <h2 className="text-[26px] leading-tight font-extrabold sm:text-[34px]">
            {english ? "Frequently Asked" : "Aksar Pooche Jaane Wale"}{" "}
            <span className="text-green-700">{english ? "Questions" : "Sawaal"}</span>
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            {english
              ? "Got questions? We've got answers."
              : "Bundle se jude aapke sawaalon ke jawaab."}
          </p>
          <div
            role="group"
            aria-label="FAQ language"
            lang="en"
            className="mt-4 inline-flex rounded-full border border-green-200 bg-white p-1 shadow-sm"
          >
            {(["Hinglish", "English"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
                className="min-h-11 min-w-[110px] cursor-pointer rounded-full text-[13px] font-bold text-green-900 transition-colors hover:bg-green-50 aria-pressed:bg-green-700 aria-pressed:text-white aria-pressed:shadow-sm"
              >
                {option}
              </button>
            ))}
          </div>
        </header>
        {faq.map(([hiQuestion, hiAnswer, enQuestion, enAnswer], i) => (
          <div
            key={hiQuestion}
            data-reveal
            className={`mb-3 rounded-[14px] border-[1.5px] bg-linear-to-br from-white to-[#f3fcf6] ${open === i ? "border-green-500 shadow-[0_8px_30px_#22c55e33]" : "border-[#d9f2e1]"}`}
          >
            <h3>
              <button
                type="button"
                id={`faq-button-${i}`}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex min-h-14 w-full cursor-pointer items-center gap-2.5 rounded-[14px] px-3 py-3 text-left text-sm font-semibold sm:min-h-[60px] sm:gap-3 sm:px-[18px] sm:text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-linear-to-br from-green-600 to-green-800 font-extrabold text-white sm:size-8"
                >
                  {i + 1}
                </span>
                <span className="flex-1">{english ? enQuestion : hiQuestion}</span>
                <span
                  aria-hidden="true"
                  className={`grid size-[26px] shrink-0 place-items-center rounded-full text-lg leading-none ${open === i ? "bg-green-700 text-white" : "bg-green-100 text-green-800"}`}
                >
                  {open === i ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={`faq-answer-${i}`}
              role="region"
              aria-labelledby={`faq-button-${i}`}
              hidden={open !== i}
              className="px-3.5 pb-4 text-sm leading-[1.65] wrap-break-word text-slate-700 sm:pr-[18px] sm:pb-[18px] sm:pl-[62px] [&_a]:font-bold [&_a]:text-green-800 [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_ul]:mt-2"
              dangerouslySetInnerHTML={{ __html: english ? enAnswer : hiAnswer }}
            />
          </div>
        ))}
      </div>
      <BuyButton />
    </section>
  );
}
