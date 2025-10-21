import { Link, NavLink } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const linkClass = ({ isActive }) =>
  `px-3 py-2 min-h-[44px] text-sm font-medium text-slate-700 hover:text-slate-900 ${
    isActive ? "text-slate-900" : ""
  }`;

export default function Navbar(){
  const [open, setOpen] = useState(false);
  const backdropRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-slate-900">Travel Vista</Link>
        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/travel-specialties" className={linkClass}>Specialties</NavLink>
          <NavLink to="/experiences" className={linkClass}>Experiences</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <Link to="/contact" className="ml-2 inline-flex items-center rounded-xl px-4 py-2 min-h-[44px] text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110">Plan Your Trip</Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-gray-700 hover:text-sky-500 transition"
          aria-label="Toggle navigation menu"
          aria-expanded={open ? 'true' : 'false'}
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {open && (
        <div className="md:hidden">
          {/* Backdrop */}
          <div
            ref={backdropRef}
            className="fixed inset-0 z-40 bg-black/20"
            onClick={() => setOpen(false)}
          />
          {/* Panel */}
          <div className="fixed inset-x-0 top-0 z-50 p-3">
            <div
              className="mx-auto max-w-6xl overflow-hidden rounded-2xl bg-white/95 backdrop-blur-md shadow-xl transition-all duration-300 ease-out origin-top scale-100 opacity-100"
              role="dialog"
              aria-modal="true"
            >
              <nav className="grid gap-1 p-2">
                <NavLink to="/" end onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-center text-lg font-medium text-gray-800 hover:text-sky-600">Home</NavLink>
                <NavLink to="/about" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-center text-lg font-medium text-gray-800 hover:text-sky-600">About</NavLink>
                <NavLink to="/travel-specialties" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-center text-lg font-medium text-gray-800 hover:text-sky-600">Travel Specialties</NavLink>
                <NavLink to="/experiences" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-center text-lg font-medium text-gray-800 hover:text-sky-600">Experiences</NavLink>
                <NavLink to="/contact" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-center text-lg font-medium text-gray-800 hover:text-sky-600">Contact</NavLink>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 w-full rounded-2xl py-3 text-center font-medium text-white bg-gradient-to-r from-sky-400 to-sky-600"
                >
                  Plan Your Trip
                </Link>
              </nav>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
