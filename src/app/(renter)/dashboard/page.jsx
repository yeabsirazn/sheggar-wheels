
"use client";

import Link from "next/link";
import { useBookings } from "@/hooks/use-bookings";
import { useEffect, useState } from "react";

export default function RenterDashboardPage() {
  const { bookings, isLoaded } = useBookings();
  const [renterName, setRenterName] = useState("");

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(
        "sheggar_wheels_renter_profile"
      );

      if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        setRenterName(profile.fullName || "");
      }
    } catch (error) {
      console.error("Could not load renter name:", error);
    }
  }, []);

  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading your dashboard...
      </main>
    );
  }

  const totalBookings = bookings.length;

  const requested = bookings.filter(
    (booking) => booking.status === "REQUESTED"
  ).length;

  const confirmed = bookings.filter(
    (booking) => booking.status === "CONFIRMED"
  ).length;

  const declined = bookings.filter(
    (booking) => booking.status === "DECLINED"
  ).length;

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 5);

  const stats = [
    {
      label: "Total Bookings",
      value: totalBookings,
      color: "bg-blue-100 text-blue-900",
    },
    {
      label: "Pending Requests",
      value: requested,
      color: "bg-amber-100 text-amber-800",
    },
    {
      label: "Confirmed",
      value: confirmed,
      color: "bg-green-100 text-green-800",
    },
    {
      label: "Declined",
      value: declined,
      color: "bg-red-100 text-red-800",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Renter Dashboard
            </h1>
           <p className="mt-2 text-gray-600">
             {renterName
              ? `Welcome back, ${renterName}! Manage your car rental activities here.`
              : "Welcome! Manage your car rental activities here."}
           </p>
          </div>
        </div>

        {/* Booking statistics */}
        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-gray-500">
                {stat.label}
              </p>

              <p className="mt-3 text-3xl font-bold text-gray-900">
                {stat.value}
              </p>

              <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${stat.color}`}
              >
                Booking overview
              </span>
            </div>
          ))}
        </section>

       
          {/* Quick actions */}
          <section className="mt-10 grid gap-5 md:grid-cols-3">

            <Link
              href="/bookings"
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-gray-900">
                My Bookings
              </h2>
              <p className="mt-2 text-gray-600">
                View your rental requests, dates, prices, and booking status.
              </p>
              <p className="mt-4 font-semibold text-blue-900">
                View booking history →
              </p>
            </Link>

            <Link
              href="/renter/profile"
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-gray-900">
                My Profile
              </h2>
              <p className="mt-2 text-gray-600">
                Update your name, email address, and phone number.
              </p>
              <p className="mt-4 font-semibold text-blue-900">
                Manage profile →
              </p>
            </Link>

            <Link
              href="/cars"
              className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-gray-900">
                Find a Car
              </h2>
              <p className="mt-2 text-gray-600">
                Explore vehicles and submit a rental request.
              </p>
              <p className="mt-4 font-semibold text-blue-900">
                Explore vehicles →
              </p>
            </Link>

          </section>


        {/* Recent bookings */}
        <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-gray-900">
              Recent Bookings
            </h2>

            <Link
              href="/bookings"
              className="font-semibold text-blue-900 hover:underline"
            >
              View All
            </Link>
          </div>

          {recentBookings.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-gray-500">
                You have not made any bookings yet.
              </p>

              <Link
                href="/cars"
                className="mt-4 inline-block font-semibold text-blue-900 hover:underline"
              >
                Find your first car
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 last:border-b-0"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {booking.carName}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {booking.pickupDate} – {booking.returnDate}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      {Number(booking.totalPrice).toLocaleString()} ETB
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          booking.status === "REQUESTED"
                            ? "bg-amber-100 text-amber-800"
                            : booking.status === "CONFIRMED"
                              ? "bg-green-100 text-green-800"
                              : booking.status === "DECLINED"
                                ? "bg-red-100 text-red-800"
                                : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </p>

                    <Link
                      href={`/bookings/${booking.id}`}
                      className="mt-1 inline-block text-sm font-semibold text-blue-900 hover:underline"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

