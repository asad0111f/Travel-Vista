import { Link } from "react-router-dom";
import SmartImage from "./SmartImage.jsx";

export default function Hero({ title, subtitle, primaryCta, secondaryCta, imageSrc }) {
  return (
    <section className="relative isolate overflow-hidden">
      {imageSrc ? (
        <SmartImage
          src={imageSrc}
          alt="Scenic travel"
          priority
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      {/* subtle gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/5" />

      <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center md:items-start justify-center gap-6 px-4 py-24 text-white md:px-6 lg:min-h-[80vh] lg:rounded-b-3xl">
        {title && (
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight drop-shadow text-center md:text-left">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="max-w-2xl text-sm sm:text-base md:text-lg text-white/90 text-center md:text-left">
            {subtitle}
          </p>
        )}
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full md:w-auto items-stretch md:items-center">
          {primaryCta?.to && (
            <Link
              to={primaryCta.to}
              className="inline-flex items-center justify-center rounded-2xl px-6 py-3 min-h-[44px] font-medium text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110 w-full sm:w-auto"
            >
              {primaryCta.label ?? "Get Started"}
            </Link>
          )}
          {secondaryCta?.to && (
            <Link
              to={secondaryCta.to}
              className="inline-flex items-center justify-center rounded-2xl px-6 py-3 min-h-[44px] text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 w-full sm:w-auto"
            >
              {secondaryCta.label ?? "Learn More"}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
