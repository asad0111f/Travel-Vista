import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import Card from "../components/Card.jsx";
import specialties from "../data/specialties.js";

export default function TravelSpecialties(){
  const { hash } = useLocation();
  const highlightedRef = useRef(null);

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.add("ring", "ring-sky-400");
      highlightedRef.current = el;
      const t = setTimeout(() => {
        el.classList.remove("ring", "ring-sky-400");
        highlightedRef.current = null;
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [hash]);

  return (
    <div>
      <Hero
        title="Our Travel Specialties"
        subtitle="From private villas to safaris, our advisors curate the perfect match for your style and dates."
        imageSrc="https://images.unsplash.com/photo-1493558103817-58b2924bce98"
        primaryCta={{ label: "Plan Your Trip", to: "/contact" }}
      />

      <section className="mx-auto max-w-6xl px-4 md:px-6 py-16">
        <p className="text-slate-600 max-w-3xl">
          Explore our full range of specialties. Select an interest to get started, or reach out and
          we’ll design something entirely bespoke.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s)=> (
            <div key={s.id} id={s.id} className="rounded-3xl">
              <Card imageSrc={s.image} title={s.title} blurb={s.blurb}>
                <Link to={`/contact?interest=${encodeURIComponent(s.id)}`} className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 min-h-[44px] text-sm text-slate-800 hover:bg-slate-50 w-full sm:w-auto">Plan This</Link>
              </Card>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
