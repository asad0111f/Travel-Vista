import { useEffect, useRef, useState } from "react";
import SmartImage from "./SmartImage.jsx";

const IMAGES = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", // ocean
  "https://images.unsplash.com/photo-1493558103817-58b2924bce98", // mountains
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05", // city view
  "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef", // desert
  "https://images.unsplash.com/photo-1468413253725-0d5181091126", // beach
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", // resort
  "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1", // map / travel
  "https://images.unsplash.com/photo-1500534623283-312aade485b7", // european street
];

export default function Gallery(){
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const prevFocus = useRef(null);
  const modalRef = useRef(null);

  const onOpen = (idx) => (e) => {
    prevFocus.current = document.activeElement;
    setCurrent(idx);
    setOpen(true);
  };

  useEffect(() => {
    if(!open) return;
    const onKey = (e) => {
      if(e.key === 'Escape') setOpen(false);
      if(e.key === 'ArrowRight') setCurrent((c)=> (c+1) % IMAGES.length);
      if(e.key === 'ArrowLeft') setCurrent((c)=> (c-1+IMAGES.length) % IMAGES.length);
    };
    document.addEventListener('keydown', onKey);
    // Close on click anywhere outside the modal content
    const onDocMouseDown = (e) => {
      if(modalRef.current && !modalRef.current.contains(e.target)){
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocMouseDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDocMouseDown);
    };
  }, [open]);

  useEffect(() => {
    if(!open && prevFocus.current){ prevFocus.current.focus(); }
  }, [open]);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {IMAGES.slice(0,8).map((src, i) => (
          <button
            key={src}
            onClick={onOpen(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            aria-label={`Open image ${i+1}`}
          >
            <SmartImage src={src} alt="Travel" className="transition duration-500 group-hover:scale-105" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={()=>setOpen(false)} />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div ref={modalRef} className="relative w-full max-w-5xl overflow-hidden rounded-3xl bg-black/20">
              <SmartImage src={IMAGES[current]} alt="Travel large" className="mx-auto max-h-[80vh] w-auto object-contain rounded-3xl" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
