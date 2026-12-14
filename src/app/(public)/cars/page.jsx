
"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CarCard from "@/components/cars/CarCard";
import { useOwnerCars } from "@/hooks/use-owner-cars";
import { useBookings } from "@/hooks/use-bookings";
import { BOOKING_STATUS } from "@/lib/constants/booking-status";

export default function CarsPage() {
  const { cars, isLoaded: carsLoaded } = useOwnerCars();

  const {
    bookings,
    isLoaded: bookingsLoaded,
  } = useBookings();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  // Read search values sent from the homepage.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setLocation(params.get("location") || "All");
    setPickupDate(params.get("pickupDate") || "");
    setReturnDate(params.get("returnDate") || "");
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const pickup = pickupDate
    ? new Date(`${pickupDate}T00:00:00`)
    : null;

  const returnDay = returnDate
    ? new Date(`${returnDate}T00:00:00`)
    : null;

  const isDateRangeValid =
    Boolean(pickupDate) &&
    Boolean(returnDate) &&
    pickup &&
    returnDay &&
    !Number.isNaN(pickup.getTime()) &&
    !Number.isNaN(returnDay.getTime()) &&
    pickup >= today &&
    returnDay > pickup;

  const hasIncompleteDates =
    Boolean(pickupDate) !== Boolean(returnDate);

  // Filter cars using search, location, category,
  // transmission and booking availability.
  const filteredCars = cars.filter((car) => {
    const matchesSearch = (car.name || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || car.category === category;

    const matchesLocation =
      location === "All" ||
      (car.location || "")
        .toLowerCase()
        .includes(location.toLowerCase());

    const matchesTransmission =
      transmission === "All" ||
      car.transmission === transmission;

    // Exclude cars with overlapping confirmed bookings.
    const hasConfirmedConflict = isDateRangeValid
      ? bookings.some((booking) => {
          const sameCar =
            String(booking.carId) === String(car.id);

          const isConfirmed =
            booking.status === BOOKING_STATUS.CONFIRMED;

          if (!sameCar || !isConfirmed) {
            return false;
          }

          return (
            pickupDate < booking.returnDate &&
            returnDate > booking.pickupDate
          );
        })
      : false;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLocation &&
      matchesTransmission &&
      !hasConfirmedConflict
    );
  });

  // Sort filtered cars by price.
  const sortedCars = [...filteredCars];

  if (sortOrder === "low-to-high") {
    sortedCars.sort(
      (a, b) => Number(a.price) - Number(b.price)
    );
  }

  if (sortOrder === "high-to-low") {
    sortedCars.sort(
      (a, b) => Number(b.price) - Number(a.price)
    );
  }

  // Reset all filters and sorting.
  function clearFilters() {
    setSearch("");
    setCategory("All");
    setLocation("All");
    setTransmission("All");
    setSortOrder("default");
    setPickupDate("");
    setReturnDate("");

    window.history.replaceState(null, "", "/cars");
  }

  if (!carsLoaded || !bookingsLoaded) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen items-center justify-center">
          <p className="text-gray-500">
            Loading available cars...
          </p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-7xl">

          {/* Page Heading */}
          <div className="mb-10">
            <p className="font-semibold text-orange-600">
              EXPLORE OUR COLLECTION
            </p>

            <h1 className="mt-2 text-3xl font-bold text-blue-950 md:text-4xl">
              Browse Available Cars
            </h1>

            <p className="mt-3 text-gray-600">
              Find the right car for your next journey in Addis Ababa.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

            {/* Search */}
            <div>
              <label
                htmlFor="car-search"
                className="mb-2 block font-medium text-gray-700"
              >
                Search for a car
              </label>

              <input
                id="car-search"
                type="text"
                placeholder="Search Toyota, Hyundai..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-900"
              />
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="mb-2 block font-medium text-gray-700"
              >
                Pickup Location
              </label>

              <input
                id="location"
                type="text"
                placeholder="e.g. Bole"
                value={location === "All" ? "" : location}
                onChange={(event) =>
                  setLocation(event.target.value || "All")
                }
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-900"
              />
            </div>

            {/* Pickup Date */}
            <div>
              <label
                htmlFor="pickup-date"
                className="mb-2 block font-medium text-gray-700"
              >
                Pickup Date
              </label>

              <input
                id="pickup-date"
                type="date"
                value={pickupDate}
                onChange={(event) => setPickupDate(event.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-900"
              />
            </div>

            {/* Return Date */}
            <div>
              <label
                htmlFor="return-date"
                className="mb-2 block font-medium text-gray-700"
              >
                Return Date
              </label>

              <input
                id="return-date"
                type="date"
                min={pickupDate || undefined}
                value={returnDate}
                onChange={(event) => setReturnDate(event.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-900"
              />
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="mb-2 block font-medium text-gray-700"
              >
                Category
              </label>

              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-900"
              >
                <option value="All">All Categories</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Van">Van</option>
                <option value="Pickup">Pickup</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>

          </div>

          {/* Transmission and sorting */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="transmission"
                className="text-sm font-medium text-gray-700"
              >
                Transmission:
              </label>

              <select
                id="transmission"
                value={transmission}
                onChange={(event) => setTransmission(event.target.value)}
                className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-900"
              >
                <option value="All">All Transmissions</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-gray-600">
                Showing {sortedCars.length} of {cars.length} cars
              </p>

              <label
                htmlFor="sortOrder"
                className="text-sm font-medium text-gray-700"
              >
                Sort by:
              </label>

              <select
                id="sortOrder"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-blue-900"
              >
                <option value="default">Default</option>
                <option value="low-to-high">Price: Low to High</option>
                <option value="high-to-low">Price: High to Low</option>
              </select>
            </div>

          </div>

          {/* Date search information */}
          {isDateRangeValid && (
            <p className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
              Showing cars available from {pickupDate} to {returnDate}.
              Cars with overlapping confirmed bookings are excluded.
            </p>
          )}

          {hasIncompleteDates && (
            <p className="mb-5 text-sm text-amber-700">
              Select both pickup and return dates to check availability.
            </p>
          )}

          {pickupDate && returnDate && !isDateRangeValid && (
            <p className="mb-5 text-sm text-red-600">
              Select valid dates. Pickup cannot be in the past,
              and return must be after pickup.
            </p>
          )}

          {/* Car Listing */}
          {sortedCars.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {sortedCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white px-6 py-16 text-center">
              <h2 className="text-xl font-bold text-gray-900">
                No cars found
              </h2>

              <p className="mt-2 text-gray-600">
                Try changing your location, dates or other filters.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-lg bg-blue-900 px-5 py-2.5 font-semibold text-white hover:bg-blue-800"
              >
                Clear All Filters
              </button>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}
