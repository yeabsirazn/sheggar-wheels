
"use client";

import { useMemo } from "react";

import { useBookings } from "@/hooks/use-bookings";
import { useOwnerCars } from "@/hooks/use-owner-cars";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";
import { getLocalData } from "@/lib/storage/local-storage";
import { STORAGE_KEYS } from "@/lib/storage/storage.keys";

export default function AdminReportsPage() {
  const { bookings, isLoaded: bookingsLoaded } = useBookings();
  const { cars, isLoaded: carsLoaded } = useOwnerCars();

  const reviews = getLocalData(STORAGE_KEYS.REVIEWS, []);

  const isLoaded = bookingsLoaded && carsLoaded;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.CONFIRMED
  );

  const expectedRevenue = confirmedBookings.reduce(
    (total, booking) => total + Number(booking.totalPrice || 0),
    0
  );

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + Number(review.rating || 0),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  const monthlyBookings = useMemo(() => {
    const months = {};

    bookings.forEach((booking) => {
      if (!booking.createdAt) return;

      const date = new Date(booking.createdAt);

      if (Number.isNaN(date.getTime())) return;

      const month = date.toLocaleString("en-US", {
        month: "short",
        year: "numeric",
      });

      months[month] = (months[month] || 0) + 1;
    });

    return Object.entries(months).sort(
      (a, b) => new Date(a[0]) - new Date(b[0])
    );
  }, [bookings]);

  function handleExportReport() {
    const rows = [
      ["Report", "Value"],
      ["Total Vehicles", cars.length],
      ["Active Vehicles", cars.filter((car) => car.status !== "INACTIVE").length],
      ["Total Bookings", bookings.length],
      ["Requested Bookings", bookings.filter((b) => b.status === BOOKING_STATUS.REQUESTED).length],
      ["Confirmed Bookings", confirmedBookings.length],
      ["Declined Bookings", bookings.filter((b) => b.status === BOOKING_STATUS.DECLINED).length],
      ["Cancelled Bookings", bookings.filter((b) => b.status === BOOKING_STATUS.CANCELLED).length],
      ["Expected Confirmed Revenue (ETB)", expectedRevenue],
      ["Total Reviews", reviews.length],
      ["Average Rating", averageRating],
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sheggar-wheels-admin-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  if (!isLoaded) {
    return <p className="p-8">Loading reports...</p>;
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Platform Reports
          </h1>
          <p className="mt-2 text-gray-600">
            Review platform performance and activity.
          </p>
        </div>

        <button
          onClick={handleExportReport}
          className="rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          Export CSV Report
        </button>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ReportCard title="Total Vehicles" value={cars.length} />
        <ReportCard
          title="Active Vehicles"
          value={cars.filter((car) => car.status !== "INACTIVE").length}
        />
        <ReportCard title="Total Bookings" value={bookings.length} />
        <ReportCard title="Confirmed Bookings" value={confirmedBookings.length} />
        <ReportCard
          title="Expected Confirmed Revenue"
          value={`${expectedRevenue.toLocaleString()} ETB`}
        />
        <ReportCard title="Total Reviews" value={reviews.length} />
        <ReportCard title="Average Rating" value={`${averageRating} / 5`} />
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-gray-900">
          Booking Status Summary
        </h2>

        <div className="space-y-4">
          {[
            ["Requested", BOOKING_STATUS.REQUESTED],
            ["Confirmed", BOOKING_STATUS.CONFIRMED],
            ["Declined", BOOKING_STATUS.DECLINED],
            ["Cancelled", BOOKING_STATUS.CANCELLED],
          ].map(([label, status]) => {
            const count = bookings.filter(
              (booking) => booking.status === status
            ).length;

            const percentage =
              bookings.length > 0 ? (count / bookings.length) * 100 : 0;

            return (
              <div key={status}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium">{label}</span>
                  <span className="text-gray-500">{count}</span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-blue-900"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Monthly Booking Activity
        </h2>

        {monthlyBookings.length === 0 ? (
          <p className="text-gray-500">No booking activity available yet.</p>
        ) : (
          <div className="space-y-3">
            {monthlyBookings.map(([month, count]) => (
              <div
                key={month}
                className="flex items-center justify-between border-b py-2"
              >
                <span className="text-gray-700">{month}</span>
                <span className="font-semibold">{count} bookings</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <p className="text-sm text-gray-500">
        Revenue represents the total value of confirmed bookings. It does not
        represent verified payments or actual collected income.
      </p>
    </main>
  );
}

function ReportCard({ title, value }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
