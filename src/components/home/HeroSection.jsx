
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const router = useRouter();

  const [location, setLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [error, setError] = useState("");

  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  function handleSearch(event) {
    event.preventDefault();
    setError("");

    // Allow location-only searches, but require both dates
    // if the visitor enters either date.
    if (pickupDate || returnDate) {
      if (!pickupDate || !returnDate) {
        setError("Please select both pickup and return dates.");
        return;
      }

      if (pickupDate < minDate) {
        setError("Pickup date cannot be in the past.");
        return;
      }

      if (returnDate <= pickupDate) {
        setError("Return date must be after pickup date.");
        return;
      }
    }

    const params = new URLSearchParams();

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (pickupDate) {
      params.set("pickupDate", pickupDate);
    }

    if (returnDate) {
      params.set("returnDate", returnDate);
    }

    const query = params.toString();

    router.push(query ? `/cars?${query}` : "/cars");
  }

  return (
    <section className="bg-gray-50">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">

        {/* Left side: Text and search */}
        <div>
          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
            Your Journey, Your Choice
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
            Find the Perfect Car for Your Next Journey
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Discover and rent quality cars from trusted local car owners
            in Addis Ababa. Simple, convenient, and reliable.
          </p>

          {/* Functional Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-8 rounded-2xl bg-white p-5 shadow-lg"
          >
            <div className="grid gap-4 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="hero-location"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Pickup Location
                </label>

                <input
                  id="hero-location"
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="e.g. Bole, Addis Ababa"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-900"
                />
              </div>

              <div>
                <label
                  htmlFor="hero-pickup"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Pickup Date
                </label>

                <input
                  id="hero-pickup"
                  type="date"
                  min={minDate}
                  value={pickupDate}
                  onChange={(event) => setPickupDate(event.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-900"
                />
              </div>

              <div>
                <label
                  htmlFor="hero-return"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Return Date
                </label>

                <input
                  id="hero-return"
                  type="date"
                  min={pickupDate || minDate}
                  value={returnDate}
                  onChange={(event) => setReturnDate(event.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-900"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-900 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
                >
                  Search Cars
                </button>
              </div>
            </div>

            {error && (
              <p className="mt-3 text-sm text-red-600">
                <span role="alert">{error}</span>
              </p>
            )}
          </form>

          <p className="mt-5 text-sm text-gray-500">
            Explore available cars and choose what works for you.
          </p>
        </div>

        {/* Right side: Hero image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
            alt="Sports car available for rental"
            className="h-[320px] w-full rounded-3xl object-cover shadow-xl md:h-[480px]"
          />

          <div className="absolute bottom-5 left-5 rounded-xl bg-white p-4 shadow-lg">
            <p className="text-sm text-gray-500">Discover</p>
            <p className="font-bold text-blue-950">Your next ride</p>
          </div>
        </div>

      </div>
    </section>
  );
}
