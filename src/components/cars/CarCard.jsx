
import Link from "next/link";

export default function CarCard({ car }) {
  const image = car.images?.[0] || car.image;

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none">

      {/* Car image */}
      <div className="h-52 overflow-hidden bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={`${car.name || "Rental car"}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-500">
            Image unavailable
          </div>
        )}
      </div>

      {/* Car information */}
      <div className="p-5">

        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            {car.category}
          </span>

          <span className="text-sm text-gray-500">
            {car.transmission}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-gray-900">
          {car.name}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          {car.location}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          {car.seats} Seats
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">

          <div>
            <p className="text-xl font-bold text-blue-950">
              {Number(car.price || 0).toLocaleString("en-ET")} ETB
            </p>
            <p className="text-xs text-gray-500">per day</p>
          </div>

          <Link
            href={`/cars/${car.id}`}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            View Details
          </Link>

        </div>
      </div>
    </article>
  );
}