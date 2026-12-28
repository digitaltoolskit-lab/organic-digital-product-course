import poster from "../../../assets/fast/poster.webp";
import { useRef, useState } from "react";
import Arrow from "../Arrow";

export default function SalesVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  async function startWithSound() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    video.volume = 1;

    try {
      await video.play();
      setHasStarted(true);
    } catch {
      video.muted = true;
      await video.play().catch(() => undefined);
    }
  }

  return (
    <div className="order-4 mx-auto mt-1.5 mb-[22px] w-full max-w-[640px] md:col-start-2 md:row-start-1 md:row-span-4 md:my-auto">
      <div className="relative isolate pt-[25px] text-[#0b1524] sm:pt-[27px]">
        <div className="absolute top-0 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#f4f7ff] bg-[linear-gradient(135deg,#101b48,#09152f)] px-3 py-1.5 text-[10px] font-bold text-white shadow-[0_8px_18px_#0b163933] sm:px-3.5 sm:text-[11px]">
          <span
            aria-hidden="true"
            className="mr-2 inline-block size-1.5 rounded-full bg-[#ff4f68] shadow-[0_0_8px_#ff4f68] motion-safe:animate-pulse"
          />
          Pehele ye 3-min video dekhein
        </div>

        <div className="relative rounded-[24px] border-[2.5px] border-[#8ed59d] bg-white p-[7px] shadow-[0_18px_45px_#17663a22,0_3px_0_#e7eee9] sm:p-[8px]">
          <div className="absolute -inset-[7px] -z-10 rounded-[29px] border border-[#d4ead8] bg-[#eef8ef]" />

          <div className="relative overflow-hidden rounded-[17px] bg-black">
            <video
              ref={videoRef}
              className="block aspect-video w-full object-contain will-change-transform [transform:translateZ(0)]"
              src={`${import.meta.env.BASE_URL}ProToolsKit_Sales_Video_v2.mp4`}
              poster={poster}
              controls
              loop
              playsInline
              preload="none"
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              disableRemotePlayback
              onContextMenu={(event) => event.preventDefault()}
              onDragStart={(event) => event.preventDefault()}
              onPlay={() => setHasStarted(true)}
              aria-label="Pro Tools Kit sales video"
            >
              Your browser does not support HTML5 video.
            </video>

            {!hasStarted && (
              <button
                type="button"
                onClick={startWithSound}
                className="absolute inset-0 z-10 m-auto flex h-fit w-fit flex-col items-center gap-2 rounded-2xl bg-transparent text-white focus-visible:outline-white"
                aria-label="Play video with sound"
              >
                <span
                  aria-hidden="true"
                  className="grid size-[56px] place-items-center rounded-full bg-[#22c55e] text-[22px] text-white shadow-[0_8px_24px_#22c55e75] transition-transform duration-300 hover:scale-105 sm:size-[64px]"
                >
                  <span className="-mr-1 ml-1">▶</span>
                </span>
                <span className="rounded-[9px] bg-[#101b4ce6] px-2.5 py-1 text-[10px] font-bold shadow-[0_6px_18px_#0008] backdrop-blur-sm sm:text-[11px]">
                  🔊 Sound ON karke dekhein
                </span>
              </button>
            )}
          </div>
        </div>

        <p className="mt-3 px-2 text-center text-[10px] font-semibold text-[#315274] sm:text-[11px]">
          3:11 min · Organic selling ka poora system samjhein
        </p>

        <a
          href="#bundle"
          className="mx-auto mt-2 flex min-h-10 max-w-[230px] items-center justify-center gap-2 rounded-full border border-[#c9dfcf] bg-white px-3 text-xs font-bold text-[#1a5b42] shadow-[0_8px_22px_#1d5b3420] transition-transform hover:-translate-y-0.5"
        >
          Explore the full bundle <Arrow />
        </a>
      </div>
    </div>
  );
}
