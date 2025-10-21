import { Link } from "react-router-dom";
import Gallery from "../components/Gallery.jsx";
import SmartImage from "../components/SmartImage.jsx";

const CATS = [
  { t:"Beaches", b:"Sun-soaked escapes on the world’s finest shores.", i:"https://images.unsplash.com/photo-1468413253725-0d5181091126" },
  { t:"City Breaks", b:"Iconic skylines, boutique stays, and culture.", i:"https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05" },
  { t:"Mountains", b:"Alpine charm, hikes, and scenic railways.", i:"https://images.unsplash.com/photo-1493558103817-58b2924bce98" },
  { t:"Culture & Food", b:"Markets, Michelin, and insider culinary tours.", i:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
  { t:"Family Trips", b:"Kid-friendly adventures with ease and comfort.", i:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267" },
  { t:"Wellness Retreats", b:"Restorative spas, yoga, and nature.", i:"https://images.unsplash.com/photo-1540555700478-4be289fbecef" },
  { t:"Cruises & Rivers", b:"Ocean and river routes with curated excursions.", i:"https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1" },
  { t:"Safaris & Nature", b:"Wildlife encounters with expert trackers.", i:"https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef" },
];

export default function Experiences(){
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">Experiences</h1>
      <p className="mt-2 text-slate-600">Unique journeys crafted around you.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CATS.map((c)=> (
          <div key={c.t} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <div className="relative aspect-[16/10] overflow-hidden">
              <SmartImage src={c.i} alt={c.t} className="transition duration-500 group-hover:scale-105" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </div>
            <div className="p-5">
              <div className="text-lg font-semibold text-slate-900">{c.t}</div>
              <p className="mt-1 text-sm text-slate-600">{c.b}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <h2 className="text-xl font-semibold text-slate-900">How It Works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-600">
          <li>Share your ideas, dates, and wish list.</li>
          <li>We design a custom itinerary and refine together.</li>
          <li>We book, manage changes, and secure VIP perks.</li>
          <li>Travel with 24/7 support.</li>
        </ol>
      </div>

      <div className="mt-12">
        <Gallery />
      </div>

      <div className="mt-12 flex items-center justify-center">
        <Link to="/contact" className="inline-flex items-center justify-center rounded-2xl px-6 py-3 min-h-[44px] font-medium text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110 w-full sm:w-auto">Start Planning</Link>
      </div>
    </div>
  );
}
