import { useMemo, useState } from 'react';

const IMAGE_CDNS = [
  'images.unsplash.com',
  'plus.unsplash.com',
  'images.pexels.com',
  'cdn.pixabay.com',
];

function isCdn(url) {
  try {
    const u = new URL(url);
    return IMAGE_CDNS.includes(u.hostname);
  } catch {
    return false;
  }
}

function withParams(src, params) {
  try {
    const u = new URL(src);
    Object.entries(params).forEach(([k, v]) => {
      u.searchParams.set(k, String(v));
    });
    return u.toString();
  } catch {
    const sep = src.includes('?') ? '&' : '?';
    const qs = new URLSearchParams(params).toString();
    return src + sep + qs;
  }
}

export default function SmartImage({
  src,
  alt = '',
  widths = [480, 768, 1024, 1280],
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  priority = false,
  className = '',
  aspect,
  rounding,
  quality = 72,
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const { finalSrc, srcSet } = useMemo(() => {
    if (!src || !isCdn(src)) {
      return { finalSrc: src, srcSet: undefined };
    }
    const base = withParams(src, { auto: 'format', fit: 'crop' });
    const entries = [];
    widths.forEach((w) => {
      entries.push(`${withParams(base, { w, q: quality, dpr: 1 })} ${w}w`);
    });
    // Include 2x variants as well
    widths.forEach((w) => {
      entries.push(`${withParams(base, { w, q: quality, dpr: 2 })} ${w * 2}w`);
    });
    const largest = Math.max(...widths);
    const final = withParams(base, { w: largest, q: quality, dpr: 1 });
    return { finalSrc: final, srcSet: entries.join(', ') };
  }, [src, widths, quality]);

  const wrapperClasses = [
    aspect || '',
    rounding || '',
    'overflow-hidden',
    'bg-slate-100',
    'h-full w-full',
    loaded ? '' : 'relative',
  ]
    .filter(Boolean)
    .join(' ');

  const imgClasses = [
    'h-full w-full object-cover',
    className || '',
  ]
    .filter(Boolean)
    .join(' ');

  const loading = priority ? 'eager' : 'lazy';
  const fetchpriority = priority ? 'high' : 'low';

  return (
    <div className={wrapperClasses} style={{ containIntrinsicSize: 'auto 256px' }}>
      {!loaded && !error && (
        <div
          aria-hidden
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100"
        />
      )}
      {!error ? (
        <img
          src={finalSrc}
          alt={alt}
          loading={loading}
          decoding="async"
          fetchpriority={fetchpriority}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          className={imgClasses}
          onLoad={() => setLoaded(true)}
          onError={() => { setError(true); setLoaded(true); }}
        />
      ) : (
        <div className={`h-full w-full ${className || ''} flex items-end justify-start p-3 bg-gradient-to-br from-sky-50 to-slate-100`}> 
          {alt && <span className="text-xs font-medium text-slate-600 line-clamp-2">{alt}</span>}
        </div>
      )}
    </div>
  );
}
