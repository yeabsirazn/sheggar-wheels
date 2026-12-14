
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import CarGallery from "@/components/cars/CarGallery";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useOwnerCars } from "@/hooks/use-owner-cars";

export default function CarDetailsPage() {
  const params = useParams();
  const { cars, isLoaded } = useOwnerCars();

  const id = String(params.id);

  // Find the vehicle using its ID
  const car = cars.find(
    (item) => String(item.id) === id
  );

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading vehicle details...
      </main>
    );
  }

  // Vehicle not found
  if (!car) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Car Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            This vehicle may have been removed or does not exist.
          </p>

          <Link
            href="/cars"
            className="mt-6 rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white"
          >
            Back to Browse Cars
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  // Support both existing and newly added vehicle image formats
  const carImages =
    car.images?.length > 0
      ? car.images
      : car.image
        ? [car.image]
        : [];

  const displayCar = {
    ...car,
    images: carImages,
  };

  // Support vehicles without owner information
  const ownerName = car.owner?.name || "Vehicle Owner";
  const ownerType = car.owner?.type || "Private Owner";

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-6 py-12">
        <div className="mx-auto max-w-7xl">

          {/* Back to catalogue */}
          <Link
            href="/cars"
            className="mb-8 inline-block font-medium text-blue-900 hover:text-orange-600"
          >
            ← Back to all cars
          </Link>

          {/* Car details */}
          <div className="grid gap-10 lg:grid-cols-2">

            {/* Car Image */}
            {carImages.length > 0 ? (
              <CarGallery car={displayCar} />
            ) : (
              <div className="flex min-h-80 items-center justify-center rounded-2xl bg-gray-200 text-gray-500">
                No vehicle image available
              </div>
            )}

            {/* Car Information */}
            <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">

              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900">
                {car.category}
              </span>

              <h1 className="mt-5 text-3xl font-bold text-blue-950 md:text-4xl">
                {car.name}
              </h1>

              <p className="mt-3 text-gray-500">
                {car.location}
              </p>

              {/* Vehicle Description */}
              <p className="mt-5 text-sm leading-7 text-gray-600">
                {car.description || "No vehicle description provided."}
              </p>

              {/* Owner Information */}
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5">
                <h2 className="text-xl font-bold text-gray-900">
                  Car Owner
                </h2>

                <div className="mt-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-900">
                    {ownerName.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <p className="font-semibold text-gray-900">
                      {ownerName}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {ownerType}
                    </p>
                  </div>
                </div>
              </div>

              {/* Rental Price */}
              <div className="my-8 border-y border-gray-200 py-6">
                <p className="text-sm text-gray-500">
                  Rental price
                </p>

                <p className="mt-2 text-3xl font-bold text-blue-950">
                  {Number(car.price).toLocaleString()} ETB
                  <span className="ml-2 text-base font-normal text-gray-500">
                    / day
                  </span>
                </p>
              </div>

              {/* Specifications */}
              <h2 className="mb-4 text-xl font-bold text-gray-900">
                Vehicle Information
              </h2>

              <div className="grid grid-cols-2 gap-4">

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {car.category}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Transmission</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {car.transmission}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Seats</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {car.seats} Passengers
                  </p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {car.location}
                  </p>
                </div>

              </div>

              {/* Booking Section */}
              <div className="mt-8 rounded-2xl bg-blue-50 p-5">

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-gray-600">
                      Daily rental price
                    </p>

                    <p className="mt-1 text-2xl font-bold text-blue-950">
                      {Number(car.price).toLocaleString()} ETB
                    </p>
                  </div>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                    Booking requests open
                  </span>
                </div>

                <Link
                  href={`/checkout?carId=${encodeURIComponent(car.id)}`}
                  className="mt-5 block w-full rounded-xl bg-blue-900 px-6 py-4 text-center font-semibold text-white transition hover:bg-blue-800"
                >
                  Book This Car
                </Link>

                <p className="mt-3 text-center text-xs text-gray-500">
                  Submit your booking request to the vehicle owner.
                </p>

              </div>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
