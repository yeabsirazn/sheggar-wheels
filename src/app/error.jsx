"use client";

import Link from "next/link";

export default function Error({ reset }) {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-gray-50 px-4 py-12 sm:px-6">
      <section className="w-full max-w-xl rounded-2xl border border-red-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-red-700">
          Something went wrong
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
          This page couldn’t be loaded
        </h1>
        <p className="mt-4 leading-7 text-gray-600">
          Please try again. Your saved booking and profile data has not been
          intentionally changed.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="min-h-11 rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            Return home
          </Link>
        </div>
      </section>
    </main>
  );
}
