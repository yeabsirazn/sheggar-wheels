
import Link from "next/link";
import cars from "@/data/cars";
import CarCard from "@/components/cars/CarCard";

export default function FeaturedCars() {
  return (
    <section className="bg-white px-6 py-20">

      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="font-semibold text-orange-600">
              EXPLORE OUR CARS
            </p>

            <h2 className="mt-2 text-3xl font-bold text-blue-950 md:text-4xl">
              Featured Vehicles
            </h2>

            <p className="mt-3 text-gray-600">
              Find a car that matches your journey and budget.
            </p>
          </div>

          <Link
            href="/cars"
            className="font-semibold text-blue-900 hover:text-orange-600"
          >
            View All Cars →
          </Link>

        </div>

        {/* Car cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}

        </div>

      </div>
    </section>
  );
}