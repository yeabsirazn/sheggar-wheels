
"use client";

import Link from "next/link";
import { useBookings } from "@/hooks/use-bookings";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";

export default function OwnerDashboardPage() {
  const { bookings, isLoaded } = useBookings();

  const requestedBookings = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.REQUESTED
  ).length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.CONFIRMED
  ).length;

  const expectedRevenue = bookings
    .filter(
      (booking) => booking.status === BOOKING_STATUS.CONFIRMED
    )
    .reduce(
      (total, booking) => total + Number(booking.totalPrice || 0),
      0
    );

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 5);

  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading dashboard...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-3xl font-bold text-gray-900">
          Owner Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Welcome to your Sheggar Wheels management dashboard.
        </p>

        {/* Dashboard Statistics */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Bookings
            </p>
            <p className="mt-2 text-3xl font-bold">
              {bookings.length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Pending Requests
            </p>
            <p className="mt-2 text-3xl font-bold text-amber-600">
              {requestedBookings}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Confirmed Bookings
            </p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {confirmedBookings}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">
              Expected Revenue
            </p>
            <p className="mt-2 text-2xl font-bold text-blue-900">
              {expectedRevenue.toLocaleString()} ETB
            </p>
          </div>

        </div>

        {/* Dashboard Navigation */}
        <h2 className="mt-10 text-xl font-bold">
          Management
        </h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <Link
            href="/owner/bookings"
            className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h3 className="text-lg font-bold">
              Manage Bookings
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Review, confirm, and decline renter requests.
            </p>
            <p className="mt-4 font-semibold text-blue-900">
              View Bookings →
            </p>
          </Link>

          <Link
            href="/owner/reviews"
            className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h3 className="text-lg font-bold">
              Manage Reviews
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Access the owner reviews section.
            </p>
            <p className="mt-4 font-semibold text-blue-900">
              View Reviews →
            </p>
          </Link>

          <Link
            href="/cars"
            className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h3 className="text-lg font-bold">
              Browse Vehicles
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              View the available vehicle catalogue.
            </p>
            <p className="mt-4 font-semibold text-blue-900">
              Browse Cars →
            </p>
          </Link>

        </div>

        {/* Recent Bookings */}
        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold">
            Recent Bookings
          </h2>

          {recentBookings.length === 0 ? (
            <p className="mt-5 text-gray-500">
              No bookings available yet.
            </p>
          ) : (
            <div className="mt-5 space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4"
                >
                  <div>
                    <p className="font-semibold">
                      {booking.carName}
                    </p>
                    <p className="text-sm text-gray-500">
                      {booking.renter?.name || "Unknown renter"}
                    </p>
                    <p className="text-xs text-gray-400">
                      {booking.id}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold">
                      {Number(booking.totalPrice || 0).toLocaleString()} ETB
                    </p>
                    <p className="text-sm text-gray-500">
                      {booking.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Link
            href="/owner/bookings"
            className="mt-5 inline-block font-semibold text-blue-900 hover:underline"
          >
            View All Bookings →
          </Link>

        </div>

      </div>
    </main>
  );
}
