import ContactForm from "../components/ContactForm.jsx";
import { Link } from "react-router-dom";

export default function Contact(){
  const faqs = [
    { q: "How soon will you respond?", a: "We typically reply within one business day." },
    { q: "Do you charge planning fees?", a: "For complex itineraries we may charge a small design fee, always disclosed upfront." },
    { q: "Can you work with specific budgets?", a: "Yes — we tailor options to your goals and budget." },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 md:px-6 py-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold text-slate-900">Contact Us</h1>
          <p className="mt-2 text-slate-600">We’ll gather details and start designing your tailor-made trip.</p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a href="https://wa.me/14167275717" target="_blank" rel="noopener" className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 min-h-[44px] text-slate-800 hover:bg-slate-50 w-full">WhatsApp</a>
            <a href="tel:+14167275717" className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 min-h-[44px] text-slate-800 hover:bg-slate-50 w-full">Phone</a>
            <a
              href="mailto:Unnati@avenuetravel.ca"
              onClick={(e) => { e.preventDefault(); window.location.href = 'mailto:Unnati@avenuetravel.ca'; }}
              className="inline-flex items-center justify-center rounded-2xl px-4 py-2 min-h-[44px] text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110 w-full"
            >
              Email
            </a>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <h2 className="text-lg font-semibold text-slate-900">FAQ</h2>
            <div className="mt-3 divide-y divide-slate-200">
              {faqs.map((f, i) => (
                <details key={i} className="py-3">
                  <summary className="cursor-pointer text-sm font-medium text-slate-800">
                    {f.q}
                  </summary>
                  <p className="mt-2 text-sm text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200">
            <iframe
              title="Office Map"
              width="100%"
              height="280"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=1687%20Avenue%20Rd,%20Toronto,%20ON%20M5M%203Y3&t=&z=15&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <ContactForm source="contact-page" />
        </div>
      </div>
    </div>
  );
}
