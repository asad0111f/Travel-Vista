import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import Card from "../components/Card.jsx";
import ContactForm from "../components/ContactForm.jsx";
import specialties from "../data/specialties.js";
import { Award, Headphones, Gift, BadgeDollarSign, Star } from "lucide-react";

export default function Home(){
  return (
    <div>
      <Hero
        title="Start Your Unforgettable Travel Experience"
        subtitle="Canada-based advisors crafting luxury, tailor-made journeys with 24/7 support and exclusive perks."
        imageSrc="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        primaryCta={{ label: "Plan Your Trip", to: "/contact" }}
        secondaryCta={{ label: "Learn More", to: "/about" }}
      />

      {/* Why Book With Us */}
      <section className="mx-auto max-w-6xl px-4 md:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 text-center">Why Book With Us</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[{
            icon: <Award className="text-[#E6C469]" size={28} />, t: "Expert Advisors", b: "Decades of destination expertise."
          },{
            icon: <Headphones className="text-[#E6C469]" size={28} />, t: "24/7 Support", b: "We’re here before, during, and after."
          },{
            icon: <Gift className="text-[#E6C469]" size={28} />, t: "Exclusive Perks", b: "VIP amenities and upgrades."
          },{
            icon: <BadgeDollarSign className="text-[#E6C469]" size={28} />, t: "Transparent Pricing", b: "No hidden fees, clear value."
          }].map((i)=> (
            <div key={i.t} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <div className="flex items-start gap-3">
                <div className="shrink-0">{i.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{i.t}</h3>
                  <p className="mt-2 text-sm text-slate-600">{i.b}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Specialties */}
      <section id="featured" className="mx-auto max-w-6xl px-4 md:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 text-center">Featured Specialties</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.slice(0, 6).map((s)=> (
            <Card key={s.id} imageSrc={s.image} title={s.title} blurb={s.blurb}>
              <Link to={`/contact?interest=${encodeURIComponent(s.id)}`} className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 min-h-[44px] text-sm text-slate-800 hover:bg-slate-50 w-full sm:w-auto">Request Itinerary</Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Inline Lead Capture */}
      <section className="mx-auto max-w-6xl px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">Start Today</div>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">Let’s Design Your Journey</h2>
            <p className="mt-2 text-slate-600">Tell us your ideas and we’ll craft a trip you’ll love.</p>
          </div>
          <div>
            <ContactForm compact source="home-lead" />
          </div>
        </div>
      </section>

      {/* Testimonials (Google Reviews style) */}
      <section className="mx-auto max-w-6xl px-4 md:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 text-center">Traveler Testimonials</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[{
            q: "Flawless planning and incredible hotels.", n: "Ava R."
          },{
            q: "We felt supported at every step.", n: "Marcus D."
          },{
            q: "Best trip of our lives.", n: "The Chen Family"
          }].map((t)=> (
            <blockquote key={t.n} className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 font-semibold">
                    {t.n.trim().charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{t.n}</div>
                    <div className="mt-0.5 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={14} className="text-amber-400" fill="currentColor" />
                      ))}
                      <span className="ml-1 text-[11px] text-slate-500">5.0 · Google</span>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-400">Verified</span>
              </div>
              <p className="mt-3 text-slate-700">“{t.q}”</p>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 md:px-6 py-16">
        <div className="rounded-3xl border border-slate-200 bg-white px-8 py-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">Ready to go?</h3>
              <p className="text-slate-600">Get a custom proposal from our expert advisors.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center justify-center rounded-2xl px-6 py-3 min-h-[44px] font-medium text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110 w-full sm:w-auto">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
