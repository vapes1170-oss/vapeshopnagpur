import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-bold uppercase tracking-widest text-lime-600">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        The link you followed may be broken or moved. Return to Vape Shop Nagpur
        to browse authentic devices and express delivery areas.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-lg bg-lime-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-lime-400"
      >
        Back to Homepage
      </Link>
    </main>
  );
}
