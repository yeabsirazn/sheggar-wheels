import Link from "next/link";

export default function RouteNotice({
  eyebrow = "Sheggar Wheels",
  title,
  description,
  primaryHref = "/",
  primaryLabel = "Return home",
  secondaryHref,
  secondaryLabel,
}) {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-gray-50 px-4 py-12 sm:px-6">
      <section
        className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10"
        aria-labelledby="route-notice-title"
      >
        <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">
          {eyebrow}
        </p>
        <h1
          id="route-notice-title"
          className="mt-3 text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl"
        >
          {title}
        </h1>
        <p className="mt-4 leading-7 text-gray-600">{description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel && (
            <Link
              href={secondaryHref}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
