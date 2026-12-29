import { useEffect, useRef, useState } from "react";

const sources = [
  ["Instagram", "instagram", "#db3688"],
  ["Facebook", "facebook", "#2563dc"],
  ["YouTube", "youtube", "#df3030"],
  ["WhatsApp", "whatsapp", "#11a955"],
  ["Google", "google", "#db7900"],
  ["Google My Business", "business", "#7852cd"],
  ["LinkedIn", "linkedin", "#087bb7"],
];

// Fictional buyer enquiries, mixed across platforms and languages.
const buyers = [
  ["Neha G.", "E-book ka payment link bhej do."],
  ["Rahul K.", "Can I buy all 20 e-books together?"],
  ["Priya S.", "₹199 mein saari PDFs milengi?"],
  ["Aman R.", "Mujhe Instagram wali book chahiye."],
  ["Sara M.", "How do I order the Canva templates?"],
  ["Karan J.", "UPI se e-book le sakta hoon?"],
  ["Riya T.", "Hinglish wali PDF kaise kharidun?"],
  ["Dev P.", "Bundle lena hai, link milega?"],
  ["Ananya D.", "Can I get the planner as a PDF?"],
  ["Kabir A.", "Payment ke baad file turant milegi?"],
  ["Meera B.", "YouTube guide ka price kya hai?"],
  ["Arjun V.", "Please send me the e-book checkout link."],
  ["Simran L.", "Dono languages ek hi price mein hain?"],
  ["Rohan N.", "SEO wali book alag se milti hai?"],
  ["Isha C.", "Can I read the PDFs on my phone?"],
  ["Vivek H.", "Excel templates bhi lene hain."],
  ["Aditi W.", "E-book ka sample dekh sakti hoon?"],
  ["Nikhil F.", "Download link email pe aayega?"],
  ["Tanya S.", "I’d like to buy the Pinterest guide."],
  ["Aditya R.", "Mega Bundle bhi add karna hai."],
  ["Kavya M.", "PDF print kar sakti hoon na?"],
  ["Sahil K.", "Is the content calendar editable?"],
  ["Pooja J.", "AI prompts ki file kitne ki hai?"],
  ["Yash T.", "E-book ke saath bonuses milenge?"],
  ["Diya P.", "Do the templates work in free Canva?"],
  ["Manav D.", "Copywriting book ka link de do."],
  ["Sneha A.", "Notion templates kaise order karun?"],
  ["Aryan G.", "₹199 wala pack abhi le sakta hoon?"],
  ["Naina V.", "Can I download the books again later?"],
  ["Harsh B.", "PDF laptop pe bhi khulegi?"],
  ["Anjali N.", "Mujhe email templates kharidne hain."],
  ["Varun C.", "Can I pay for the bundle by card?"],
  ["Zoya H.", "Reels hooks wali file bhi milegi?"],
  ["Akash L.", "LinkedIn guide ka sample milega?"],
  ["Maya F.", "I want the English e-book set."],
  ["Pranav S.", "E-books offline padh sakta hoon?"],
  ["Sana R.", "Printable planner ka link bhej do."],
  ["Kunal M.", "Bundle mein kitni files hain?"],
  ["Ira K.", "Can I get an invoice for the e-books?"],
  ["Aarav J.", "WhatsApp guide bhi pack mein hai?"],
  ["Shreya T.", "E-book leni hai, GPay chalega?"],
  ["Dhruv P.", "How much is the complete PDF set?"],
  ["Muskan D.", "Templates ka preview dikha doge?"],
  ["Rajat A.", "Course launch wali PDF chahiye."],
  ["Tanvi G.", "Is the 365-day planner included?"],
  ["Sameer V.", "₹297 wala digital pack kaise loon?"],
  ["Avni B.", "Order karun toh ZIP file milegi?"],
  ["Mohit N.", "E-book ka latest edition hai na?"],
  ["Alia C.", "Please add the template pack too."],
  ["Ishaan H.", "Dono bundles ka total kitna hoga?"],
];

const order = [0, 6, 3, 1, 4, 2, 5];
const travelMs = 2200;
const desktopPath = (i: number) => `M4 ${20 + i * 48} C85 ${20 + i * 48} 80 164 150 164`;
const mobilePath = (i: number) => `M${20 + i * 40} 0 Q${20 + i * 40} 44 140 44`;

function LeadDot({ path }: { path: string }) {
  return (
    <g
      key={path}
      style={{
        offsetPath: `path("${path}")`,
        offsetRotate: "0deg",
        animation: `lead-travel ${travelMs}ms linear both`,
      }}
    >
      <circle r="11" fill="#22e777" opacity=".25" />
      <circle r="6" fill="#00cb58" stroke="white" strokeWidth="2" />
    </g>
  );
}

export default function LeadDemo() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [arrival, setArrival] = useState(0);
  const count = 12 + (arrival % 989);
  const running = visible && !paused;

  useEffect(() => {
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    document.addEventListener("visibilitychange", sync);
    observer.observe(panel.current!);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(preference.matches);
    preference.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setArrival((previous) => previous + 1), travelMs);
    return () => window.clearTimeout(timer);
  }, [running, arrival]);

  const active = order[(arrival + 2 + Number(running)) % order.length];
  return (
    <div
      ref={panel}
      data-reveal
      data-running={running}
      className="lead-demo mx-auto mt-1 w-[calc(100%-24px)] max-w-[980px] text-center rounded-3xl border border-slate-200 bg-white p-3 text-slate-950 shadow-[0_18px_50px_-28px_#173e3666] sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2 md:justify-between">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play sale demo" : "Pause sale demo"}
          title={paused ? "Play sale demo" : "Pause sale demo"}
          className="flex min-h-8 items-center gap-2 rounded-full bg-slate-950 px-3 font-mono text-[11px] font-bold tracking-widest text-white"
        >
          <span
            aria-hidden="true"
            className="lead-status relative size-2 rounded-full bg-green-400"
          />
          LIVE DEMO
        </button>
        <div className="w-full text-[clamp(17px,2.3vw,25px)] leading-tight font-extrabold tracking-tight md:w-auto">
          Free platforms se{" "}
          <em className="inline-block bg-linear-to-r from-violet-600 to-emerald-600 bg-clip-text font-serif text-[1.12em] text-transparent">
            sales aise aati hain
          </em>
        </div>
      </div>
      <div className="grid grid-cols-1 items-center md:grid-cols-[28%_36%_36%]">
        <div className="grid grid-cols-7 gap-1 md:grid-cols-1 md:gap-2">
          {sources.map(([name, icon], i) => (
            <div
              key={icon}
              title={name}
              className={`flex h-9 items-center justify-center gap-2 rounded-xl border bg-white shadow-sm transition duration-500 md:h-10 md:justify-start md:px-2 ${active === i ? "border-green-400 shadow-green-200 md:translate-x-1" : "border-slate-100"}`}
            >
              <img
                alt={name}
                src={`${import.meta.env.BASE_URL}lead-icons/${icon}.webp`}
                width="24"
                height="24"
                loading="lazy"
                className="w-[70%] max-w-6 rounded-[18%]"
              />
              <span
                aria-hidden="true"
                className="hidden text-left text-[12px] leading-tight font-bold md:block lg:text-[14px]"
              >
                {name}
              </span>
              <span className="ml-auto hidden rounded-md bg-green-100 px-1.5 py-0.5 text-[10px] font-bold text-green-700 md:block">
                FREE
              </span>
            </div>
          ))}
        </div>
        <div className="relative grid h-[88px] place-items-center md:h-[328px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 300 328"
            preserveAspectRatio="none"
            className="absolute inset-0 hidden size-full md:block"
          >
            {sources.map(([, icon], i) => (
              <path
                key={icon}
                d={desktopPath(i)}
                stroke={active === i ? "#16bd69" : "#d2dce7"}
                className={active === i ? "lead-stream" : ""}
                fill="none"
                strokeWidth="2"
                strokeDasharray="6 7"
              />
            ))}
            <path
              d="M150 164 H300"
              className="lead-stream"
              stroke="#20c575"
              strokeWidth="2.5"
              strokeDasharray="6 7"
            />
            {running && <LeadDot path={desktopPath(active) + " H300"} />}
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 280 88"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full md:hidden"
          >
            {sources.map(([, icon], i) => (
              <path
                key={icon}
                d={mobilePath(i)}
                stroke={active === i ? "#16bd69" : "#d2dce7"}
                className={active === i ? "lead-stream" : ""}
                fill="none"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            ))}
            <path
              d="M140 44 V88"
              className="lead-stream"
              stroke="#20c575"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {running && <LeadDot path={mobilePath(active) + " V88"} />}
          </svg>
          <div className="relative rounded-full bg-linear-to-br from-green-400 to-green-700 px-4 py-2 text-[11px] leading-tight font-bold text-white shadow-[0_0_0_7px_#22c55e22,0_0_0_14px_#22c55e11,0_10px_24px_#16a34a55] md:flex md:flex-col md:size-[104px] md:justify-center md:p-0 md:text-[13px]">
            <strong className="block md:text-[15px]">ORGANIC</strong> Sales system
          </div>
        </div>
        <div className="relative rounded-[26px] border-[6px] border-[#121419] bg-white p-2 text-left shadow-[0_16px_30px_-14px_#0f172a66] md:p-3">
          {running && count > 12 && (
            <span
              key={count}
              className="lead-toast absolute -top-5 right-0 rounded-full bg-green-600 px-3 py-1 text-[11px] font-bold text-white shadow-md"
            >
              +1 New sale
            </span>
          )}
          <div className="mb-2 flex items-center justify-between px-1 font-extrabold">
            Sales Inbox{" "}
            <span className="rounded-lg bg-green-100 px-2 py-1 text-[12px] text-green-800 tabular-nums">
              Aaj: {count.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="grid gap-1.5 overflow-hidden">
            {[0, 1, 2, 3].map((offset) => {
              const index = order[(arrival + 2 - offset + order.length) % order.length];
              const [name, icon, color] = sources[index];
              const [person, message] = buyers[(arrival - offset + buyers.length) % buyers.length];
              return (
                <div
                  key={`${count}-${offset}-${person}`}
                  className={`lead-message flex items-center gap-2 rounded-xl border p-1.5 md:py-2 ${offset === 0 ? "border-green-200 bg-green-50" : "border-slate-100 bg-slate-50"} ${offset === 3 ? "hidden md:flex" : ""}`}
                >
                  <span
                    style={{ backgroundColor: color }}
                    className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white"
                  >
                    {person[0]}
                    {person.split(" ")[1][0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-[12px] font-bold">
                      {person}
                      <span style={{ color }} className="text-[10px]">
                        {icon === "business" ? "Google Business" : name}
                      </span>
                    </div>
                    <div className="truncate text-[11px] text-slate-600">{message}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5 px-5 sm:px-0 text-[10px] font-semibold sm:text-[12px]">
        {["DMs", "WhatsApp chats", "Calls", "Enquiry forms", "Walk-ins"].map((label) => (
          <span
            key={label}
            className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-1"
          >
            <span className="size-1.5 rounded-full bg-green-500" />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
