import { useState } from "react";

export default function BrandLogo({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span
      className={`flex items-center justify-center whitespace-nowrap text-sm font-extrabold text-[#0b315b] ${className}`}
    >
      Pro Tools Kit
    </span>
  ) : (
    <img
      src={`${import.meta.env.BASE_URL}pro-tools-kit.png`}
      alt="Pro Tools Kit"
      width="227"
      height="79"
      onError={() => setFailed(true)}
      className={`block object-contain ${className}`}
    />
  );
}
