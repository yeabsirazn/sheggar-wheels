
"use client";

import Link from "next/link";
import { useBookings } from "@/hooks/use-bookings";
import { useOwnerCars } from "@/hooks/use-owner-cars";
import { useEffect, useState } from "react";
import {
  getLocalData,
} from "@/lib/storage/local-storage";
import { STORAGE_KEYS } from "@/lib/storage/storage.keys";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";

const dashboardLinks = [
  {
    title: "Manage Users",
    description: "View and manage platform users.",
    href: "/admin/users",
  },
  {
    title: "Manage Cars",
    description: "Review and manage listed vehicles.",
    href: "/admin/cars",
  },
  {
    title: "Manage Bookings",
    description: "Monitor all rental bookings.",
    href: "/admin/bookings",
  },
  {
    title: "Manage Reviews",
    description: "Monitor renter feedback.",
    href: "/admin/reviews",
  },
  {
    title: "Reports",
    description: "View platform performance.",
    href: "/admin/reports",
  },
  {
    title: "Settings",
    description: "Configure platform settings.",
    href: "/admin/settings",
  },
];

export default function AdminDashboard() {
  const { bookings, isLoaded: bookingsLoaded } = useBookings();
  const { cars, isLoaded: carsLoaded } = useOwnerCars();

  const [reviews, setReviews] = useState([]);
  const [reviewsLoaded, setReviewsLoaded] = useState(false);

  useEffect(() => {
    setReviews(getLocalData(STORAGE_KEYS.REVIEWS, []));
    setReviewsLoaded(true);
  }, []);

  const isLoaded =
    bookingsLoaded && carsLoaded && reviewsLoaded;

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

  const statistics = [
    {
      title: "Total Cars",
      value: cars.length,
    },
    {
      title: "Total Bookings",
      value: bookings.length,
    },
    {
      title: "Pending Bookings",
      value: requestedBookings,
    },
    {
      title: "Confirmed Bookings",
      value: confirmedBookings,
    },
    {
      title: "Total Reviews",
      value: reviews.length,
    },
    {
      title: "Expected Revenue",
      value: `${expectedRevenue.toLocaleString()} ETB`,
    },
  ];

  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading admin dashboard...
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-gray-500">
          Overview of the Sheggar Wheels platform.
        </p>
      </div>

      <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">
              {item.title}
            </p>

            <p className="mt-3 text-2xl font-bold text-blue-900">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h3 className="text-xl font-bold text-gray-900">
          Administration
        </h3>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dashboardLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h4 className="text-lg font-bold text-gray-900">
                {item.title}
              </h4>

              <p className="mt-2 text-sm text-gray-500">
                {item.description}
              </p>

              <span className="mt-5 inline-block text-sm font-semibold text-blue-900">
                Open section →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
