
"use client";

import { useState } from "react";
import { useBookings } from "@/hooks/use-bookings";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";
import BookingStatusBadge from "@/components/ui/BookingStatusBadge";

export default function OwnerBookingsPage() {
  const {
    bookings,
    updateBookingStatus,
    isLoaded,
  } = useBookings();

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("ALL");

  // Booking status summary
  const requestedCount = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.REQUESTED
  ).length;

  const confirmedCount = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.CONFIRMED
  ).length;

  const declinedCount = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.DECLINED
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.CANCELLED
  ).length;

  // Revenue calculations
  const confirmedBookings = bookings.filter(
    (booking) => booking.status === BOOKING_STATUS.CONFIRMED
  );

  const expectedRevenue = confirmedBookings.reduce(
    (total, booking) => total + Number(booking.totalPrice || 0),
    0
  );

  const averageBookingValue =
    confirmedBookings.length > 0
      ? expectedRevenue / confirmedBookings.length
      : 0;

  // Search and filter bookings
  const filteredBookings = bookings.filter((booking) => {
    const search = searchTerm.toLowerCase().trim();

    const renterName = booking.renter?.name || "";
    const bookingId = booking.id || "";

    const matchesSearch =
      renterName.toLowerCase().includes(search) ||
      bookingId.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "ALL" ||
      booking.status === statusFilter;

    const bookingDate = new Date(booking.createdAt);
    const now = new Date();

    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 7);

    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);

    const validBookingDate = !Number.isNaN(
      bookingDate.getTime()
    );

    const matchesDate =
      dateFilter === "ALL" ||
      (validBookingDate &&
        dateFilter === "TODAY" &&
        bookingDate >= startOfToday &&
        bookingDate <= now) ||
      (validBookingDate &&
        dateFilter === "LAST_7_DAYS" &&
        bookingDate >= sevenDaysAgo &&
        bookingDate <= now) ||
      (validBookingDate &&
        dateFilter === "LAST_30_DAYS" &&
        bookingDate >= thirtyDaysAgo &&
        bookingDate <= now);

    return matchesSearch && matchesStatus && matchesDate;
  });

  // Confirm or decline a booking
 function handleStatusChange(bookingId, newStatus) {
  const targetBooking = bookings.find(
    (booking) => booking.id === bookingId
  );

  if (!targetBooking) {
    alert("Booking not found.");
    return;
  }

  // Check for overlapping confirmed bookings before confirmation.
  if (newStatus === BOOKING_STATUS.CONFIRMED) {
    const hasConflict = bookings.some((booking) => {
      if (booking.id === bookingId) return false;

        const sameCar =
          String(booking.carId) === String(targetBooking.carId);

        const alreadyConfirmed =
          booking.status === BOOKING_STATUS.CONFIRMED;

        if (!sameCar || !alreadyConfirmed) return false;

        return (
          targetBooking.pickupDate < booking.returnDate &&
          targetBooking.returnDate > booking.pickupDate
        );
      });

      if (hasConflict) {
        alert(
          "Cannot confirm this booking. Another confirmed booking already overlaps with these rental dates."
        );
        return;
      }
    }

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus.toLowerCase()} this booking?`
    );

    if (!confirmed) return;

    const saved = updateBookingStatus(bookingId, newStatus);

    if (!saved) {
      alert("Could not update booking status. Please try again.");
    }
  }

  function handleExportBookings() {
  if (filteredBookings.length === 0) {
    alert("There are no bookings to export.");
    return;
  }

  const headers = [
    "Booking ID",
    "Car",
    "Renter",
    "Email",
    "Pickup Date",
    "Return Date",
    "Duration",
    "Daily Price",
    "Total Price",
    "Status",
    "Created At",
  ];

  const rows = filteredBookings.map((booking) => [
    booking.id,
    booking.carName,
    booking.renter?.name || "",
    booking.renter?.email || "",
    booking.pickupDate,
    booking.returnDate,
    booking.duration,
    booking.dailyPrice,
    booking.totalPrice,
    booking.status,
    booking.createdAt,
  ]);

  const escapeCSV = (value) =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ].join("\r\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "sheggar-wheels-bookings.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

  // Loading state
  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading booking requests...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <h1 className="text-3xl font-bold text-gray-900">
          Manage Booking Requests
        </h1>

        <p className="mt-2 text-gray-500">
          Review renter requests and manage their booking status.
        </p>

        {/* Booking Status Summary */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Requested
            </p>
            <p className="mt-2 text-3xl font-bold text-amber-600">
              {requestedCount}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Confirmed
            </p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {confirmedCount}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Declined
            </p>
            <p className="mt-2 text-3xl font-bold text-red-600">
              {declinedCount}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Cancelled
            </p>
            <p className="mt-2 text-3xl font-bold text-gray-600">
              {cancelledCount}
            </p>
          </div>

        </div>

        {/* Revenue Summary */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Expected Revenue
            </p>
            <p className="mt-2 text-2xl font-bold text-green-700">
              {expectedRevenue.toLocaleString()} ETB
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Average Confirmed Booking Value
            </p>
            <p className="mt-2 text-2xl font-bold text-blue-900">
              {averageBookingValue.toLocaleString(undefined, {
                maximumFractionDigits: 2,
              })} ETB
            </p>
          </div>

        </div>

        {/* Search and Filters */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">

          <input
            type="text"
            aria-label="Search bookings by renter or reference"
            placeholder="Search renter name or booking reference..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-900"
          />

          <select
            aria-label="Filter bookings by status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-gray-300 bg-white px-4 py-3"
          >
            <option value="ALL">All Bookings</option>
            <option value="REQUESTED">Requested</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="DECLINED">Declined</option>
            <option value="CANCELLED">Cancelled</option>
          </select>

          <select
            aria-label="Filter bookings by date"
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value)}
            className="rounded-xl border border-gray-300 bg-white px-4 py-3"
          >
            <option value="ALL">All Dates</option>
            <option value="TODAY">Today</option>
            <option value="LAST_7_DAYS">Last 7 Days</option>
            <option value="LAST_30_DAYS">Last 30 Days</option>
          </select>
        </div>

        {/* Results Count */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          Showing {filteredBookings.length} of {bookings.length} bookings
        </p>

        <button
          type="button"
          onClick={handleExportBookings}
          disabled={filteredBookings.length === 0}
          className="rounded-xl bg-blue-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Export Bookings (CSV)
        </button>
      </div>

        {/* Booking List */}
        {filteredBookings.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold">
              No Matching Bookings
            </h2>

            <p className="mt-2 text-gray-500">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6">

            {filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >

                {/* Booking Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div>
                    <h2 className="text-xl font-bold">
                      {booking.carName}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Reference: {booking.id}
                    </p>
                  </div>

                  <BookingStatusBadge status={booking.status} />

                </div>

                <hr className="my-5" />

                {/* Booking Information */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                  <div>
                    <p className="text-sm text-gray-500">
                      Renter
                    </p>

                    <p className="font-semibold">
                      {booking.renter?.name || "Unknown renter"}
                    </p>

                    <p className="text-sm text-gray-500">
                      {booking.renter?.email || "No email provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Rental Period
                    </p>

                    <p className="font-semibold">
                      {booking.pickupDate} to {booking.returnDate}
                    </p>

                    <p className="text-sm text-gray-500">
                      {booking.duration} days
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Total Price
                    </p>

                    <p className="text-xl font-bold text-blue-900">
                      {Number(booking.totalPrice || 0).toLocaleString()} ETB
                    </p>
                  </div>

                </div>

                {/* Owner Actions */}
                {booking.status === BOOKING_STATUS.REQUESTED && (
                  <div className="mt-6 flex flex-wrap gap-3">

                    <button
                      type="button"
                      onClick={() =>
                        handleStatusChange(
                          booking.id,
                          BOOKING_STATUS.CONFIRMED
                        )
                      }
                      className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
                    >
                      Confirm Booking
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleStatusChange(
                          booking.id,
                          BOOKING_STATUS.DECLINED
                        )
                      }
                      className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                    >
                      Decline Booking
                    </button>

                  </div>
                )}

              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}
