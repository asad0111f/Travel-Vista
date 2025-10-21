import { Link } from "react-router-dom";

export default function NotFound(){
  return (
    <section className="mx-auto max-w-6xl px-4 md:px-6 py-24 text-center">
      <h1 className="text-4xl font-semibold text-slate-900">Page Not Found</h1>
      <p className="mt-2 text-slate-600">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="mt-6 inline-flex rounded-2xl px-6 py-3 font-medium text-white bg-gradient-to-r from-sky-400 to-sky-600 shadow-lg hover:brightness-110">Back Home</Link>
    </section>
  );
}
