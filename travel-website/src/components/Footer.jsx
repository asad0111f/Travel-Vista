export default function Footer(){
  return (
    <footer className="mt-16 border-t border-[#E6C469] bg-white/60">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-8 text-sm text-slate-600">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 text-center sm:text-left">
          <div>
            <div className="text-base font-semibold text-slate-900">Travel Vista</div>
            <p className="mt-1">Luxury travel planning for unforgettable journeys.</p>
          </div>
          <div className="text-slate-500">© {new Date().getFullYear()} Travel Vista</div>
        </div>
      </div>
    </footer>
  );
}
