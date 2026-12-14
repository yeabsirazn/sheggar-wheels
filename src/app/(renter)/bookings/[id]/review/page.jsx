
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { useBookings } from "@/hooks/use-bookings";
import { useOwnerCars } from "@/hooks/use-owner-cars";

import { BOOKING_STATUS } from "@/lib/constants/booking-status";
import { STORAGE_KEYS } from "@/lib/storage/storage.keys";
import {
  getLocalData,
  setLocalData,
} from "@/lib/storage/local-storage";

import { createReview } from "@/features/reviews/review.model";
import { validateReview } from "@/lib/validation/review.validation";

export default function ReviewPage() {
  const params = useParams();
  const bookingId = String(params.id);

  const { bookings, isLoaded: bookingsLoaded } = useBookings();
  const { cars, isLoaded: carsLoaded } = useOwnerCars();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  if (!bookingsLoaded || !carsLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading review page...
      </main>
    );
  }

  const booking = bookings.find(
    (item) => String(item.id) === bookingId
  );

  if (!booking) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="text-2xl font-bold">Booking Not Found</h1>
        <Link href="/bookings" className="mt-5 text-blue-900 underline">
          Back to My Bookings
        </Link>
      </main>
    );
  }

  const car = cars.find(
    (item) => String(item.id) === String(booking.carId)
  );

  const reviews = getLocalData(STORAGE_KEYS.REVIEWS, []);

  const existingReview = reviews.find(
    (review) => String(review.bookingId) === bookingId
  );

  const isConfirmed = booking.status === BOOKING_STATUS.CONFIRMED;

  function handleSubmit(event) {
    event.preventDefault();
    setSuccess(false);

    const latestReviews = getLocalData(STORAGE_KEYS.REVIEWS, []);

    const validation = validateReview({
      booking,
      rating,
      comment,
      existingReviews: latestReviews,
    });

    setErrors(validation.errors);

    if (!validation.isValid) return;

    const newReview = createReview({
      booking,
      rating,
      comment,
    });

    const saved = setLocalData(
      STORAGE_KEYS.REVIEWS,
      [...latestReviews, newReview]
    );

    if (!saved) {
      setErrors({
        storage: "Could not save your review. Please try again.",
      });
      return;
    }

    setSuccess(true);
    setRating(0);
    setComment("");
    setErrors({});
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">

        <Link
          href={`/bookings/${bookingId}`}
          className="font-medium text-blue-900 hover:underline"
        >
          ← Back to Booking Details
        </Link>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Rate Your Rental Experience
          </h1>

          <p className="mt-2 text-gray-500">
            Share your experience to help other renters make better decisions.
          </p>

          <div className="mt-6 rounded-xl bg-gray-50 p-5">
            <p className="font-semibold text-gray-900">
              {booking.carName || car?.name || "Rental Vehicle"}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Booking Reference: {booking.id}
            </p>

            <p className="mt-1 text-sm text-gray-500">
              {booking.pickupDate} — {booking.returnDate}
            </p>
          </div>

          {existingReview ? (
            <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
              <h2 className="font-bold text-green-800">
                You have already reviewed this booking.
              </h2>

              <p className="mt-2 text-amber-500">
                {"★".repeat(existingReview.rating)}
                {"☆".repeat(5 - existingReview.rating)}
              </p>

              <p className="mt-2 text-gray-700">
                {existingReview.comment}
              </p>

              <Link
                href="/bookings"
                className="mt-5 inline-block font-semibold text-blue-900 hover:underline"
              >
                Back to My Bookings →
              </Link>
            </div>
          ) : !isConfirmed ? (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="font-bold text-amber-800">
                Review Not Available
              </h2>

              <p className="mt-2 text-sm text-amber-900">
                You can only review a booking after the owner confirms it.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              <div>
                <label className="block font-semibold text-gray-900">
                  Your Rating
                </label>

                <div className="mt-3 flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={rating === star}
                      className={`text-4xl transition ${
                        star <= rating
                          ? "text-amber-400"
                          : "text-gray-300"
                      } hover:scale-110`}
                    >
                      ★
                    </button>
                  ))}
                </div>

                {rating > 0 && (
                  <p className="mt-2 text-sm text-gray-600">
                    You selected {rating} out of 5 stars.
                  </p>
                )}

                {errors.rating && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.rating}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="review-comment"
                  className="block font-semibold text-gray-900"
                >
                  Your Review
                </label>

                <textarea
                  id="review-comment"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  rows={5}
                  maxLength={500}
                  placeholder="Describe your rental experience..."
                  className="mt-3 w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-blue-900 focus:ring-2 focus:ring-blue-100"
                />

                <div className="mt-2 flex justify-between text-sm text-gray-500">
                  <span>Minimum 10 characters</span>
                  <span>{comment.length}/500</span>
                </div>

                {errors.comment && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.comment}
                  </p>
                )}
              </div>

              {errors.storage && (
                <p className="text-sm text-red-600">
                  {errors.storage}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Submit Review
              </button>
            </form>
          )}

          {success && (
            <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
              <h2 className="font-bold text-green-800">
                Review Submitted Successfully!
              </h2>

              <p className="mt-2 text-sm text-green-700">
                Thank you for sharing your rental experience.
              </p>

              <Link
                href="/bookings"
                className="mt-4 inline-block font-semibold text-blue-900 hover:underline"
              >
                Return to My Bookings →
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
