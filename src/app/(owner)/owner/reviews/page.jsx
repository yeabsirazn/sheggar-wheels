
"use client";

import { useMemo, useState } from "react";

import { useOwnerCars } from "@/hooks/use-owner-cars";
import { STORAGE_KEYS } from "@/lib/storage/storage.keys";
import { getLocalData } from "@/lib/storage/local-storage";

export default function OwnerReviewsPage() {
  const { cars, isLoaded: carsLoaded } = useOwnerCars();
  const [reviews] = useState(() =>
    getLocalData(STORAGE_KEYS.REVIEWS, [])
  );
  const [ratingFilter, setRatingFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const isLoaded = carsLoaded;

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesRating =
        ratingFilter === "ALL" ||
        Number(review.rating) === Number(ratingFilter);

      const searchText = search.toLowerCase();

      const matchesSearch =
        (review.carName || "").toLowerCase().includes(searchText) ||
        (review.renterName || "").toLowerCase().includes(searchText) ||
        (review.comment || "").toLowerCase().includes(searchText);

      return matchesRating && matchesSearch;
    });
  }, [reviews, ratingFilter, search]);

  const totalReviews = reviews.length;

  const averageRating = totalReviews
    ? (
        reviews.reduce(
          (total, review) => total + Number(review.rating),
          0
        ) / totalReviews
      ).toFixed(1)
    : "0.0";

  const getRatingCount = (rating) =>
    reviews.filter(
      (review) => Number(review.rating) === rating
    ).length;

  function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  if (!isLoaded) {
    return <p className="p-6">Loading reviews...</p>;
  }

  return (
    <main className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Customer Reviews
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Review feedback from customers who rented your cars.
        </p>
      </div>

      {/* Summary cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Reviews</p>
          <p className="mt-2 text-3xl font-bold">{totalReviews}</p>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Average Rating</p>
          <p className="mt-2 text-3xl font-bold">
            {averageRating} <span className="text-yellow-500">★</span>
          </p>
          <p className="text-sm text-gray-500">Out of 5 stars</p>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Cars Reviewed</p>
          <p className="mt-2 text-3xl font-bold">
            {new Set(reviews.map((review) => review.carId)).size}
          </p>
        </div>
      </section>

      {/* Rating distribution */}
      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-4 font-semibold text-gray-900">
          Rating Distribution
        </h2>

        <div className="space-y-3">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = getRatingCount(rating);
            const percentage = totalReviews
              ? (count / totalReviews) * 100
              : 0;

            return (
              <div
                key={rating}
                className="flex items-center gap-3 text-sm"
              >
                <span className="w-12 shrink-0">
                  {rating} ★
                </span>

                <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-yellow-400"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <span className="w-8 text-right text-gray-500">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Review filters */}
      <section className="flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search car, renter or comment..."
          className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
        />

        <select
          value={ratingFilter}
          onChange={(event) => setRatingFilter(event.target.value)}
          className="rounded-lg border bg-white px-4 py-3"
        >
          <option value="ALL">All ratings</option>
          <option value="5">5 stars</option>
          <option value="4">4 stars</option>
          <option value="3">3 stars</option>
          <option value="2">2 stars</option>
          <option value="1">1 star</option>
        </select>
      </section>

      {/* Reviews list */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">
            Customer Feedback
          </h2>
          <span className="text-sm text-gray-500">
            {filteredReviews.length} reviews
          </span>
        </div>

        {filteredReviews.length === 0 ? (
          <div className="rounded-xl border border-dashed bg-white p-10 text-center">
            <p className="font-medium text-gray-700">
              No reviews found
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Reviews will appear here after customers review completed rentals.
            </p>
          </div>
        ) : (
          filteredReviews.map((review) => {
            const car = cars.find(
              (item) => String(item.id) === String(review.carId)
            );

            return (
              <article
                key={review.id}
                className="rounded-xl border bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {review.carName || car?.name || "Unknown car"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Reviewed by {review.renterName || "Customer"}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-lg tracking-wide text-yellow-500">
                      {"★".repeat(
                        Math.max(0, Math.min(5, Number(review.rating) || 0))
                      )}
                      <span className="text-gray-300">
                        {"★".repeat(
                          5 -
                            Math.max(
                              0,
                              Math.min(5, Number(review.rating) || 0)
                            )
                        )}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500">
                      {review.createdAt
                        ? formatDate(review.createdAt)
                        : "Date unavailable"}
                    </p>
                  </div>
                </div>

                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-gray-700">
                  {review.comment}
                </p>

                <p className="mt-3 text-xs text-gray-400">
                  Booking reference: {review.bookingId || "Unavailable"}
                </p>
              </article>
            );
          })
        )}
      </section>
    </main>
  );
}
