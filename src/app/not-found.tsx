import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-shell flex min-h-[60vh] items-center py-20">
      <div className="max-w-2xl rounded-[2rem] border border-black/5 bg-white p-8 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.3)] sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">404</p>
        <h1 className="headline-lg mt-4 text-4xl text-slate-950 sm:text-5xl">
          This page does not exist.
        </h1>
        <p className="mt-5 text-base leading-7 text-slate-600">
          The link may be outdated or the page may have been moved as part of the redesign.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Return home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Contact SoBytes
          </Link>
        </div>
      </div>
    </section>
  );
}
