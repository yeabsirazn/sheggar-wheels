
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { useBookings } from "@/hooks/use-bookings";
import { useOwnerCars } from "@/hooks/use-owner-cars";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";

const TRACKING_STEPS = [
  {
    title: "Booking Request Submitted",
    description: "Your booking request has been received.",
  },
  {
    title: "Owner Review",
    description: "The vehicle owner reviews your request.",
  },
  {
    title: "Booking Decision",
    description: "The owner confirms or declines your request.",
  },
];

const STATUS_CONFIG = {
  [BOOKING_STATUS.REQUESTED]: {
    label: "Awaiting Approval",
    color: "bg-amber-100 text-amber-800",
    description: "Your booking request is waiting for the owner's response.",
    completedSteps: 1,
  },
  [BOOKING_STATUS.CONFIRMED]: {
    label: "Confirmed",
    color: "bg-green-100 text-green-800",
    description: "Your booking has been confirmed by the owner.",
    completedSteps: 3,
  },
  [BOOKING_STATUS.DECLINED]: {
    label: "Declined",
    color: "bg-red-100 text-red-800",
    description: "Unfortunately, the owner declined your booking request.",
    completedSteps: 3,
  },
  [BOOKING_STATUS.CANCELLED]: {
    label: "Cancelled",
    color: "bg-gray-200 text-gray-700",
    description: "This booking has been cancelled.",
    completedSteps: 1,
  },
};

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

function formatETB(value) {
  return `${Number(value || 0).toLocaleString("en-ET")} ETB`;
}

export default function BookingTrackingPage() {
  const params = useParams();
  const bookingId = String(params.id);

  const {
    bookings,
    isLoaded: bookingsLoaded,
  } = useBookings();

  const {
    cars,
    isLoaded: carsLoaded,
  } = useOwnerCars();

  if (!bookingsLoaded || !carsLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-600">
          Loading booking tracking...
        </p>
      </main>
    );
  }

  const booking = bookings.find(
    (item) => String(item.id) === bookingId
  );

  if (!booking) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900">
          Booking Not Found
        </h1>

        <p className="mt-3 text-gray-500">
          We could not find the booking you are trying to track.
        </p>

        <Link
          href="/bookings"
          className="mt-6 rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Back to My Bookings
        </Link>
      </main>
    );
  }

  const car = cars.find(
    (item) => String(item.id) === String(booking.carId)
  );

  const status =
    STATUS_CONFIG[booking.status] || {
      label: booking.status || "Unknown",
      color: "bg-gray-100 text-gray-700",
      description: "The booking status is currently unavailable.",
      completedSteps: 0,
    };

  const isDeclined =
    booking.status === BOOKING_STATUS.DECLINED;

  const isCancelled =
    booking.status === BOOKING_STATUS.CANCELLED;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">

        {/* Navigation */}
        <div className="mb-6 flex flex-wrap justify-between gap-3">
          <Link
            href="/bookings"
            className="font-medium text-blue-900 hover:underline"
          >
            ← My Bookings
          </Link>

          <Link
            href={`/bookings/${bookingId}`}
            className="font-medium text-blue-900 hover:underline"
          >
            View Booking Details →
          </Link>
        </div>

        {/* Header */}
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                Booking Tracking
              </p>

              <h1 className="mt-2 text-2xl font-bold text-gray-900">
                Track Your Rental
              </h1>

              <p className="mt-2 break-all text-sm text-gray-500">
                Reference: {booking.id}
              </p>
            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-bold ${status.color}`}
            >
              {status.label}
            </span>
          </div>

          <div className="mt-6 rounded-xl bg-gray-50 p-5">
            <p className="font-semibold text-gray-900">
              Current Booking Status
            </p>

            <p className="mt-2 text-sm text-gray-600">
              {status.description}
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Booking Progress
          </h2>

          <div className="mt-8">
            {TRACKING_STEPS.map((step, index) => {
              const completed =
                index < status.completedSteps;

              const current =
                booking.status === BOOKING_STATUS.REQUESTED &&
                index === 1;

              const finalDecision =
                index === 2 &&
                (booking.status === BOOKING_STATUS.CONFIRMED ||
                  isDeclined);

              return (
                <div key={step.title} className="relative flex gap-4 pb-9 last:pb-0">

                  {index !== TRACKING_STEPS.length - 1 && (
                    <div
                      className={`absolute left-[15px] top-8 h-full w-0.5 ${
                        completed ? "bg-green-500" : "bg-gray-200"
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                      completed
                        ? "bg-green-600 text-white"
                        : current
                        ? "bg-amber-400 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {completed ? "✓" : index + 1}
                  </div>

                  <div className="pt-1">
                    <p className="font-semibold text-gray-900">
                      {step.title}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {step.description}
                    </p>

                    {current && (
                      <span className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        In Progress
                      </span>
                    )}

                    {finalDecision && (
                      <span
                        className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          booking.status === BOOKING_STATUS.CONFIRMED
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {status.label}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {(isDeclined || isCancelled) && (
            <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="font-semibold text-gray-800">
                {isDeclined
                  ? "Booking declined"
                  : "Booking cancelled"}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                {status.description}
              </p>
            </div>
          )}
        </section>

        {/* Vehicle */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Rental Information
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">Vehicle</p>
              <p className="mt-1 font-semibold text-gray-900">
                {booking.carName || car?.name || "Rental Vehicle"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Vehicle Location</p>
              <p className="mt-1 font-semibold text-gray-900">
                {car?.location || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Pickup Date</p>
              <p className="mt-1 font-semibold text-gray-900">
                {formatDate(booking.pickupDate)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Return Date</p>
              <p className="mt-1 font-semibold text-gray-900">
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
              <p className="text-sm text-gray-500">Total Rental Price</p>
              <p className="mt-1 font-semibold text-blue-900">
                {formatETB(booking.totalPrice)}
              </p>
            </div>
          </div>
        </section>

        {/* Footer actions */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/bookings/${bookingId}`}
            className="rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Booking Details
          </Link>

          <Link
            href="/bookings"
            className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100"
          >
            All My Bookings
          </Link>
        </div>
      </div>
    </main>
  );
}
