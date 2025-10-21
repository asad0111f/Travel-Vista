import { useEffect, useMemo, useState } from "react";

const initial = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  dates: "",
  message: "",
  budget: "",
  passengers: "",
  cabin: "",
};

export default function ContactForm({ compact = false, source = "site" }) {
  const [data, setData] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [statusText, setStatusText] = useState("");
  // If an explicit endpoint isn't provided, post to FormSubmit
  // which forwards submissions to the specified email address.
  const fallbackEmail = "Unnati@avenuetravel.ca";
  const endpoint =
    import.meta.env.VITE_FORMSPREE_URL ||
    `https://formsubmit.co/ajax/${encodeURIComponent(fallbackEmail)}`;
  const demoMode = false; // Always send when endpoint is set (env or fallback)

  const onChange = (e) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!data.name.trim()) e.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Valid email required";
    if (!data.destination.trim()) e.destination = "Where are you headed?";
    if (!data.dates.trim()) e.dates = "Approximate dates are helpful";
    if (!data.message.trim()) e.message = "Tell us a bit about your trip";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setStatusText("");

    const payload = {
      ...data,
      source,
    };

    const submitViaFormRedirect = (fields) => {
      const form = document.createElement("form");
      form.action = `https://formsubmit.co/${fallbackEmail}`;
      form.method = "POST";
      form.target = "_blank"; // don't navigate away
      const extras = { _subject: `New inquiry from ${fields.name || "Travel Vista"}`, _template: "table" };
      const all = { ...fields, ...extras };
      Object.entries(all).forEach(([k, v]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = k;
        input.value = String(v ?? "");
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);
    };

    try {
      if (demoMode) {
        await new Promise((r) => setTimeout(r, 600));
        setStatus("success");
        setData(initial);
        return;
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...payload,
          _subject: `New inquiry from ${data.name || "Travel Vista"}`,
          _template: "table",
        }),
      });
      if (!res.ok) {
        let details = "";
        try {
          const info = await res.json();
          details = info.message || info.error || JSON.stringify(info);
        } catch {}
        // Fallback cases:
        // - FormSubmit: initial verification or CORS -> use redirect fallback
        // - Formspree: "Form not found" (or any non-2xx) -> use redirect fallback
        const shouldFallback =
          endpoint.includes("formsubmit.co") ||
          endpoint.includes("formspree.io") ||
          /form not found/i.test(details || "");
        if (shouldFallback) {
          setStatusText(
            details ||
              "Submission blocked until email is verified. We've opened a fallback window to complete submission."
          );
          // Attempt a non-AJAX fallback post in a new tab
          submitViaFormRedirect(payload);
          // Consider as success from the user's perspective
          setStatus("success");
          setData(initial);
          return;
        }
        throw new Error(details || "Request failed");
      }
      setStatus("success");
      setData(initial);
    } catch (err) {
      // Final attempt: try redirect fallback if not already tried
      try {
        submitViaFormRedirect(payload);
        setStatus("success");
        setData(initial);
      } catch {
        setStatus("error");
        setStatusText(err?.message || "Network or service error");
      }
    }
  };

  return (
    <div className="relative">
      {demoMode && (
        <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
          Demo mode: set VITE_FORMSPREE_URL in your environment to enable submissions.
        </div>
      )}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700">Name</label>
            <input
              name="name"
              value={data.name}
              onChange={onChange}
              className={`mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 ${
                errors.name ? "border-rose-300 focus:border-rose-400" : "border-slate-200 focus:border-sky-300"
              }`}
              placeholder="Jane Doe"
            />
            {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Email</label>
            <input
              name="email"
              type="email"
              value={data.email}
              onChange={onChange}
              className={`mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 ${
                errors.email ? "border-rose-300 focus:border-rose-400" : "border-slate-200 focus:border-sky-300"
              }`}
              placeholder="jane@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700">Phone (optional)</label>
            <input
              name="phone"
              value={data.phone}
              onChange={onChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-300 placeholder:text-slate-400"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Destination</label>
            <input
              name="destination"
              value={data.destination}
              onChange={onChange}
              className={`mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 ${
                errors.destination ? "border-rose-300 focus:border-rose-400" : "border-slate-200 focus:border-sky-300"
              }`}
              placeholder="Italy, Maldives, Kenya..."
            />
            {errors.destination && <p className="mt-1 text-xs text-rose-600">{errors.destination}</p>}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700">Dates</label>
            <input
              name="dates"
              value={data.dates}
              onChange={onChange}
              className={`mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 ${
                errors.dates ? "border-rose-300 focus:border-rose-400" : "border-slate-200 focus:border-sky-300"
              }`}
              placeholder="Approx. dates or month"
            />
            {errors.dates && <p className="mt-1 text-xs text-rose-600">{errors.dates}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Budget (optional)</label>
            <select
              name="budget"
              value={data.budget}
              onChange={onChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-300"
            >
              <option value="">Select...</option>
              <option value="under-5k">Under $5,000</option>
              <option value="5-10k">$5,000 – $10,000</option>
              <option value="10-20k">$10,000 – $20,000</option>
              <option value="20k+">$20,000+</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700">Passengers (optional)</label>
            <select
              name="passengers"
              value={data.passengers}
              onChange={onChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-300"
            >
              <option value="">Select...</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3-4">3–4</option>
              <option value="5+">5+</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Cabin/Class (optional)</label>
            <select
              name="cabin"
              value={data.cabin}
              onChange={onChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-300"
            >
              <option value="">Select...</option>
              <option value="economy">Economy</option>
              <option value="premium">Premium Economy</option>
              <option value="business">Business</option>
              <option value="first">First</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700">Message</label>
          <textarea
            name="message"
            value={data.message}
            onChange={onChange}
            rows={compact ? 3 : 5}
            className={`mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 ${
              errors.message ? "border-rose-300 focus:border-rose-400" : "border-slate-200 focus:border-sky-300"
            }`}
            placeholder="Tell us more about your ideal trip..."
          />
          {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
        </div>

        <input type="hidden" name="source" value={source} />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center rounded-2xl px-6 py-2.5 min-h-[44px] font-medium text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110 disabled:opacity-60 w-full sm:w-auto"
          >
            {status === "sending" ? "Sending…" : "Send Request"}
          </button>
          {status === "success" && (
            <span className="text-sm text-emerald-600">Thanks! We’ll be in touch shortly.</span>
          )}
          {status === "error" && (
            <span className="text-sm text-rose-600">{statusText || "Something went wrong. Please try again."}</span>
          )}
        </div>
      </form>
    </div>
  );
}
