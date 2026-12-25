export default function GuideCover({
  title,
  number,
  className = "",
}: {
  title: string;
  number: number;
  className?: string;
}) {
  const color = ["#153377", "#0f5470", "#493587", "#18385d"][(((number - 1) % 4) + 4) % 4];
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: color }}
      className={`relative isolate flex aspect-[5/7] flex-col justify-between overflow-hidden rounded-[6px] border border-white/25 bg-[radial-gradient(ellipse_at_top_right,#ffffff25,transparent_70%)] p-[.65em] text-left text-white ${className}`}
    >
      <span className="font-semibold tracking-wide text-[#ffe0a1]">PRO TOOLS KIT</span>
      <strong className="leading-tight wrap-break-word">{title}</strong>
      <span className="font-semibold tracking-widest text-blue-100">
        VOL. {String(number).padStart(2, "0")}
      </span>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="absolute right-0 bottom-0 -z-1 w-full text-blue-100/25"
      >
        <circle cx="93" cy="79" r="33" fill="none" stroke="currentColor" />
        <circle cx="93" cy="79" r="43" fill="none" stroke="currentColor" />
        <path
          d="m14 108 31-30 22 8 43-49m-25 2 25-2-2 25"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
