
"use client";

import { useEffect, useMemo, useState } from "react";

import {
  getLocalData,
  setLocalData,
} from "@/lib/storage/local-storage";

import { STORAGE_KEYS } from "@/lib/storage/storage.keys";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("ALL");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setReviews(getLocalData(STORAGE_KEYS.REVIEWS, []));
    setIsLoaded(true);
  }, []);

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        (review.carName || "").toLowerCase().includes(searchTerm) ||
        (review.renterName || "").toLowerCase().includes(searchTerm) ||
        (review.comment || "").toLowerCase().includes(searchTerm);

      const matchesRating =
        ratingFilter === "ALL" ||
        Number(review.rating) === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [reviews, search, ratingFilter]);

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + Number(review.rating || 0),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  function handleDeleteReview(review) {
    const confirmed = window.confirm(
      `Delete the review for ${review.carName}?`
    );

    if (!confirmed) return;

    const updatedReviews = reviews.filter(
      (item) => item.id !== review.id
    );

    const saved = setLocalData(
      STORAGE_KEYS.REVIEWS,
      updatedReviews
    );

    if (saved) {
      setReviews(updatedReviews);
    } else {
      alert("Could not delete the review.");
    }
  }

  if (!isLoaded) {
    return <p className="p-8">Loading reviews...</p>;
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Review Management
        </h1>
        <p className="mt-2 text-gray-600">
          Monitor customer feedback and manage submitted reviews.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Reviews</p>
          <p className="mt-2 text-2xl font-bold">{reviews.length}</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Average Rating</p>
          <p className="mt-2 text-2xl font-bold">
            {averageRating} / 5
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Five-Star Reviews</p>
          <p className="mt-2 text-2xl font-bold">
            {reviews.filter((review) => Number(review.rating) === 5).length}
          </p>
        </div>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search vehicle, renter, or comment..."
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
          />

          <select
            value={ratingFilter}
            onChange={(event) => setRatingFilter(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="ALL">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>

        <p className="mb-4 text-sm text-gray-500">
          Showing {filteredReviews.length} of {reviews.length} reviews
        </p>

        {filteredReviews.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No reviews found.
          </p>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-xl border border-gray-200 p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <div>
                    <h2 className="font-bold text-gray-900">
                      {review.carName || "Unknown Vehicle"}
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Reviewed by {review.renterName || "Unknown Renter"}
                    </p>

                    <p className="mt-2 font-semibold text-amber-600">
                      {"★".repeat(
                        Math.max(0, Math.min(5, Number(review.rating) || 0))
                      )}
                      {"☆".repeat(
                        5 -
                        Math.max(0, Math.min(5, Number(review.rating) || 0))
                      )}
                      <span className="ml-2 text-sm text-gray-600">
                        {review.rating}/5
                      </span>
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteReview(review)}
                    className="h-fit rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                  >
                    Delete Review
                  </button>
                </div>

                <p className="mt-4 text-gray-700">
                  {review.comment}
                </p>

                <p className="mt-3 text-xs text-gray-400">
                  {review.createdAt
                    ? new Date(review.createdAt).toLocaleString()
                    : "Date unavailable"}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
