
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { useBookings } from "@/hooks/use-bookings";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";
import BookingStatusBadge from "@/components/ui/BookingStatusBadge";

export default function AdminBookingsPage() {
  const { bookings, isLoaded } = useBookings();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        String(booking.id || "").toLowerCase().includes(searchTerm) ||
        (booking.carName || "").toLowerCase().includes(searchTerm) ||
        (booking.renter?.name || "").toLowerCase().includes(searchTerm) ||
        (booking.renter?.email || "").toLowerCase().includes(searchTerm);

      const matchesStatus =
        statusFilter === "ALL" ||
        booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const countByStatus = (status) =>
    bookings.filter((booking) => booking.status === status).length;

  const totalConfirmedRevenue = bookings
    .filter((booking) => booking.status === BOOKING_STATUS.CONFIRMED)
    .reduce((total, booking) => total + Number(booking.totalPrice || 0), 0);

  if (!isLoaded) {
    return <p className="p-8">Loading bookings...</p>;
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Booking Management
        </h1>
        <p className="mt-2 text-gray-600">
          Monitor and review all platform booking requests.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "Total Bookings", value: bookings.length },
          {
            label: "Requested",
            value: countByStatus(BOOKING_STATUS.REQUESTED),
          },
          {
            label: "Confirmed",
            value: countByStatus(BOOKING_STATUS.CONFIRMED),
          },
          {
            label: "Declined",
            value: countByStatus(BOOKING_STATUS.DECLINED),
          },
          {
            label: "Cancelled",
            value: countByStatus(BOOKING_STATUS.CANCELLED),
          },
          {
            label: "Expected Confirmed Revenue",
            value: `${totalConfirmedRevenue.toLocaleString()} ETB`,
          },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            aria-label="Search bookings"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search booking ID, renter, or vehicle..."
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
          />

          <select
            aria-label="Filter bookings by status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="ALL">All Statuses</option>
            <option value={BOOKING_STATUS.REQUESTED}>Requested</option>
            <option value={BOOKING_STATUS.CONFIRMED}>Confirmed</option>
            <option value={BOOKING_STATUS.DECLINED}>Declined</option>
            <option value={BOOKING_STATUS.CANCELLED}>Cancelled</option>
          </select>
        </div>

        <p className="mb-4 text-sm text-gray-500">
          Showing {filteredBookings.length} of {bookings.length} bookings
        </p>

        {filteredBookings.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No bookings found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Renter</th>
                  <th className="p-3">Vehicle</th>
                  <th className="p-3">Rental Period</th>
                  <th className="p-3">Total Price</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Details</th>
                </tr>
              </thead>

              <tbody>
                {[...filteredBookings]
                  .sort(
                    (a, b) =>
                      new Date(b.createdAt || 0) -
                      new Date(a.createdAt || 0)
                  )
                  .map((booking) => (
                    <tr key={booking.id} className="border-t">
                      <td className="p-3 font-semibold">
                        {booking.id}
                      </td>

                      <td className="p-3">
                        <p className="font-medium">
                          {booking.renter?.name || "N/A"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {booking.renter?.email || "No email"}
                        </p>
                      </td>

                      <td className="p-3">{booking.carName}</td>

                      <td className="p-3">
                        <p>{booking.pickupDate}</p>
                        <p className="text-xs text-gray-500">
                          to {booking.returnDate}
                        </p>
                      </td>

                      <td className="p-3 font-medium">
                        {Number(booking.totalPrice || 0).toLocaleString()} ETB
                      </td>

                      <td className="p-3">
                        <BookingStatusBadge status={booking.status} />
                      </td>

                      <td className="p-3">
                        <Link
                          href={`/bookings/${booking.id}`}
                          className="font-semibold text-blue-800 hover:underline"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
