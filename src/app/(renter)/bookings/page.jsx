
"use client";

import Link from "next/link";
import { useBookings } from "@/hooks/use-bookings";

export default function BookingsPage() {
  const { bookings, isLoaded } = useBookings();

  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading your bookings...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-900">
          My Bookings
        </h1>

        <p className="mt-2 text-gray-600">
          View and manage your rental requests.
        </p>

        {bookings.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-bold">
              No Bookings Yet
            </h2>

            <p className="mt-3 text-gray-500">
              You have not submitted any rental requests.
            </p>

            <Link
              href="/cars"
              className="mt-6 inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white"
            >
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {bookings.map((booking) => (
              <article
                key={booking.id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      {booking.carName}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Reference: {booking.id}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      booking.status === "REQUESTED"
                        ? "bg-amber-100 text-amber-700"
                        : booking.status === "CONFIRMED"
                        ? "bg-green-100 text-green-700"
                        : booking.status === "DECLINED"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-gray-500">
                      Pickup Date
                    </p>
                    <p className="font-semibold">
                      {booking.pickupDate}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Return Date
                    </p>
                    <p className="font-semibold">
                      {booking.returnDate}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Rental Duration
                    </p>
                    <p className="font-semibold">
                      {booking.duration} days
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                  <div>
                    <p className="text-sm text-gray-500">
                      Total Rental Price
                    </p>

                    <p className="text-xl font-bold text-blue-900">
                      {booking.totalPrice.toLocaleString()} ETB
                    </p>
                  </div>

                  <Link
                    href={`/bookings/${booking.id}`}
                    className="rounded-lg border border-blue-900 px-5 py-2 font-semibold text-blue-900 hover:bg-blue-50"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
