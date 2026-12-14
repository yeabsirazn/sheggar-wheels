
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import { useBookings } from "@/hooks/use-bookings";
import { useOwnerCars } from "@/hooks/use-owner-cars";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";

const STATUS_STYLES = {
  [BOOKING_STATUS.REQUESTED]: {
    label: "Pending Approval",
    color: "bg-amber-100 text-amber-800",
    description: "Your booking request is waiting for the owner's response.",
  },
  [BOOKING_STATUS.CONFIRMED]: {
    label: "Confirmed",
    color: "bg-green-100 text-green-800",
    description: "The owner has confirmed your booking.",
  },
  [BOOKING_STATUS.DECLINED]: {
    label: "Declined",
    color: "bg-red-100 text-red-800",
    description: "The owner has declined this booking request.",
  },
  [BOOKING_STATUS.CANCELLED]: {
    label: "Cancelled",
    color: "bg-gray-200 text-gray-700",
    description: "This booking has been cancelled.",
  },
};

function formatETB(value) {
  return `${Number(value || 0).toLocaleString("en-ET")} ETB`;
}

function formatDate(value) {
  if (!value) return "Not available";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-ET", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BookingDetailsPage() {
  const params = useParams();
  const bookingId = String(params.id);
  const [isCancelling, setIsCancelling] = useState(false);

  const {
    bookings,
    updateBookingStatus,
    isLoaded: bookingsLoaded,
  } = useBookings();

  const {
    cars,
    isLoaded: carsLoaded,
  } = useOwnerCars();

  if (!bookingsLoaded || !carsLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-600">Loading booking details...</p>
      </main>
    );
  }

  const booking = bookings.find(
    (item) => String(item.id) === bookingId
  );

  if (!booking) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <div className="rounded-2xl bg-white p-10 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900">
            Booking Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            This booking does not exist or may have been removed.
          </p>

          <Link
            href="/bookings"
            className="mt-6 inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Back to My Bookings
          </Link>
        </div>
      </main>
    );
  }

  const car = cars.find(
    (item) => String(item.id) === String(booking.carId)
  );

  const statusInfo = STATUS_STYLES[booking.status] || {
    label: booking.status || "Unknown",
    color: "bg-gray-100 text-gray-700",
    description: "The current booking status is unavailable.",
  };

  const carImage = car?.images?.[0] || car?.image;

  function handleCancelBooking() {
    if (isCancelling) return;

    if (booking.status !== BOOKING_STATUS.REQUESTED) {
      window.alert("Only pending booking requests can be cancelled.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    setIsCancelling(true);

    const updated = updateBookingStatus(
      booking.id,
      BOOKING_STATUS.CANCELLED
    );

    if (!updated) {
      window.alert("Could not cancel the booking. Please try again.");
    }

    setIsCancelling(false);
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-5xl">

        {/* Navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/bookings"
            className="font-medium text-blue-900 hover:underline"
          >
            ← Back to My Bookings
          </Link>

          <Link
            href="/cars"
            className="font-medium text-blue-900 hover:underline"
          >
            Browse Cars →
          </Link>
        </div>

        {/* Booking Header */}
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                Booking Reference
              </p>

              <h1 className="mt-1 break-all text-2xl font-bold text-gray-900">
                {booking.id}
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Submitted:{" "}
                {booking.createdAt
                  ? new Date(booking.createdAt).toLocaleString()
                  : "Not available"}
              </p>
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${statusInfo.color}`}
            >
              {statusInfo.label}
            </span>
          </div>

          <div className="mt-6 rounded-xl bg-gray-50 p-4">
            <p className="font-semibold text-gray-900">
              Booking Status
            </p>

            <p className="mt-1 text-sm text-gray-600">
              {statusInfo.description}
            </p>
          </div>
        </section>

        {/* Vehicle Information */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Vehicle Information
          </h2>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl bg-gray-100">
              {carImage ? (
                <img
                  src={carImage}
                  alt={booking.carName || "Rental vehicle"}
                  className="h-56 w-full object-cover"
                />
              ) : (
                <div className="flex h-56 items-center justify-center text-gray-400">
                  Vehicle image unavailable
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900">
                {booking.carName || car?.name || "Rental Vehicle"}
              </h3>

              <div className="mt-4 space-y-3 text-sm">
                <p>
                  <span className="text-gray-500">Car ID: </span>
                  <span className="font-medium text-gray-900">
                    {booking.carId}
                  </span>
                </p>

                <p>
                  <span className="text-gray-500">Category: </span>
                  <span className="font-medium text-gray-900">
                    {car?.category || "Not available"}
                  </span>
                </p>

                <p>
                  <span className="text-gray-500">Location: </span>
                  <span className="font-medium text-gray-900">
                    {car?.location || "Not available"}
                  </span>
                </p>

                <p>
                  <span className="text-gray-500">Transmission: </span>
                  <span className="font-medium text-gray-900">
                    {car?.transmission || "Not available"}
                  </span>
                </p>

                <p>
                  <span className="text-gray-500">Seats: </span>
                  <span className="font-medium text-gray-900">
                    {car?.seats || "Not available"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {!car && (
            <p className="mt-4 text-sm text-amber-700">
              Some vehicle information is unavailable because this vehicle
              may have been removed or is no longer in the vehicle list.
            </p>
          )}
        </section>

        {/* Renter Information */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Renter Information
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="mt-1 font-semibold text-gray-900">
                {booking.renter?.name || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="mt-1 break-all font-semibold text-gray-900">
                {booking.renter?.email || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="mt-1 font-semibold text-gray-900">
                {booking.renter?.phone || "Not provided"}
              </p>
            </div>
          </div>
        </section>

        {/* Rental Information */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Rental Schedule
          </h2>

          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Pickup Date</p>
              <p className="mt-2 text-lg font-bold text-gray-900">
                {formatDate(booking.pickupDate)}
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Return Date</p>
              <p className="mt-2 text-lg font-bold text-gray-900">
                {formatDate(booking.returnDate)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Rental Duration</p>
              <p className="mt-1 font-semibold text-gray-900">
                {booking.duration || 0} days
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Daily Rental Price</p>
              <p className="mt-1 font-semibold text-gray-900">
                {formatETB(booking.dailyPrice)}
              </p>
            </div>
          </div>
        </section>

        {/* Price Breakdown */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Price Breakdown
          </h2>

          <div className="mt-5 space-y-4">
            <div className="flex justify-between gap-4 text-gray-600">
              <span>Daily rental price</span>
              <span>{formatETB(booking.dailyPrice)}</span>
            </div>

            <div className="flex justify-between gap-4 text-gray-600">
              <span>Rental duration</span>
              <span>{booking.duration || 0} days</span>
            </div>

            <hr />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-lg font-bold text-gray-900">
                Total Rental Price
              </span>

              <span className="text-2xl font-bold text-blue-900">
                {formatETB(booking.totalPrice)}
              </span>
            </div>

            <p className="text-xs text-gray-500">
              This is the booking&apos;s calculated rental price, not a record
              of payment received.
            </p>
          </div>
        </section>

        {/* Booking Activity */}
        
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Booking Activity
          </h2>

          <div className="mt-5 space-y-5">
            {(booking.statusHistory || [
              {
                status: BOOKING_STATUS.REQUESTED,
                changedAt: booking.createdAt,
              },
            ]).map((activity, index) => {
              const activityInfo = STATUS_STYLES[activity.status];

              return (
                <div key={`${activity.status}-${index}`} className="flex gap-4">
                  <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-blue-900" />

                  <div>
                    <p className="font-semibold text-gray-900">
                      {activityInfo?.label || activity.status}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {activity.changedAt
                        ? new Date(activity.changedAt).toLocaleString()
                        : "Date unavailable"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>


        {/* Actions */}
        <section className="mt-6 flex flex-wrap gap-3">
          {booking.status === BOOKING_STATUS.REQUESTED && (
            <button
              type="button"
              onClick={handleCancelBooking}
              disabled={isCancelling}
              className="rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              {isCancelling ? "Cancelling..." : "Cancel Booking"}
              
            </button>
          )}

          <Link
            href="/bookings"
            className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            My Bookings
          </Link>

          <Link
            href="/cars"
            className="rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Browse Cars
          </Link>
        </section>
      </div>
    </main>
  );
}
