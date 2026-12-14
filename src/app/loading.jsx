export default function Loading() {
  return (
    <main
      className="flex min-h-[50vh] items-center justify-center px-6 py-12"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 text-gray-600">
        <span
          aria-hidden="true"
          className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-blue-900 motion-reduce:animate-none"
        />
        <span>Loading Sheggar Wheels…</span>
      </div>
    </main>
  );
}
