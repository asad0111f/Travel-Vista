import { useState } from "react";
import SmartImage from "./SmartImage.jsx";

export default function Card({ imageSrc, title, blurb, eyebrow, children }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
      {(imageSrc && !failed) ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <SmartImage
            src={imageSrc}
            alt={title || "Travel image"}
            className="transition-transform duration-500 group-hover:scale-[1.05]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>
      ) : null}

      <div className="p-5 text-center sm:text-left">
        {eyebrow && <div className="text-xs uppercase tracking-widest font-semibold text-slate-500">{eyebrow}</div>}
        {title && <h3 className="mt-1 text-lg font-semibold text-slate-900">{title}</h3>}
        {blurb && <p className="mt-2 text-sm text-slate-600">{blurb}</p>}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
