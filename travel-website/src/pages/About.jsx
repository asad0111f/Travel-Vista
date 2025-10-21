import { Link } from "react-router-dom";
import SmartImage from "../components/SmartImage.jsx";

export default function About(){
  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6 py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
        {/* Story */}
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">Our Story</h1>
          <p className="mt-3 text-slate-600">
            Travel Vista is a boutique team of advisors crafting tailor-made journeys with care and
            precision. From milestone celebrations to last-minute escapes, we design itineraries that
            feel effortless and unforgettable.
          </p>
          <p className="mt-2 text-slate-600">
            We partner with award-winning hotels, guides, and cruise lines worldwide, leveraging
            insider access and exclusive amenities so you travel better.
          </p>
          <Link to="/contact" className="mt-5 inline-flex items-center rounded-2xl px-6 py-3 font-medium text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110">Contact Us</Link>
        </div>

        {/* Travel collage */}
        <div className="grid grid-cols-3 gap-3">
          <SmartImage src="https://images.unsplash.com/photo-1493558103817-58b2924bce98" alt="Mountains" className="h-40 w-full rounded-2xl object-cover sm:h-48" />
          <SmartImage src="https://images.unsplash.com/photo-1505691938895-1758d7feb511" alt="Villa" className="h-40 w-full rounded-2xl object-cover sm:h-48" />
          <SmartImage src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" alt="Resort" className="h-40 w-full rounded-2xl object-cover sm:h-48" />
          <SmartImage src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Beach" className="h-40 w-full rounded-2xl object-cover sm:h-48" />
          <SmartImage src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb" alt="Hotel" className="h-40 w-full rounded-2xl object-cover sm:h-48" />
          <SmartImage src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1" alt="River" className="h-40 w-full rounded-2xl object-cover sm:h-48" />
        </div>
      </div>

      {/* Affiliations / awards */}
      <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 text-center text-slate-500">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">Virtuoso Partner</div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">IATA Certified</div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">Top Travel Advisor</div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">5★ Client Reviews</div>
      </div>

      {/* 4-step process */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">How We Work</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4">
          {["Discover","Design","Book","Support"].map((step, i)=> (
            <div key={step} className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-sky-600">{i+1}</div>
              <div className="mt-2 font-semibold text-slate-900">{step}</div>
              <p className="mt-1 text-sm text-slate-600">{i===0?"Brief call to align on your goals.":i===1?"We craft a custom itinerary and refine it.":i===2?"We confirm, secure perks, and manage details.":"We’re here 24/7 before and during travel."}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
