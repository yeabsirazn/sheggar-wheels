
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { useOwnerCars } from "@/hooks/use-owner-cars";
import { useBookings } from "@/hooks/use-bookings";
import { createBooking } from "@/features/bookings/booking.model";
import { validateBooking } from "@/lib/validation/booking.validation";
import {
  calculateRentalDays,
  calculateRentalPrice,
} from "@/lib/utils/calculations";

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const carId = searchParams.get("carId");

  const {
    cars,
    isLoaded: carsLoaded,
  } = useOwnerCars();

  const {
  bookings,
  addBooking,
  isLoaded: bookingsLoaded,
} = useBookings();

 

  // String comparison supports both numeric sample IDs
  // and dynamic IDs such as CAR-1730000000000.
  const car = cars.find(
    (item) => String(item.id) === String(carId)
  );

const [renterName, setRenterName] = useState("");
const [renterEmail, setRenterEmail] = useState("");
const [renterPhone, setRenterPhone] = useState("");
const [profileLoaded, setProfileLoaded] = useState(false);
const isLoaded = carsLoaded && bookingsLoaded && profileLoaded;
useEffect(() => {
  try {
    const savedProfile = localStorage.getItem(
      "sheggar_wheels_renter_profile"
    );

    if (savedProfile) {
      const profile = JSON.parse(savedProfile);

      setRenterName(profile.fullName || "");
      setRenterEmail(profile.email || "");
      setRenterPhone(profile.phone || "");
    }
  } catch (error) {
    console.error("Could not load renter profile:", error);
  } finally {
    setProfileLoaded(true);
  }
}, []);

  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [errors, setErrors] = useState({});
  const [createdBooking, setCreatedBooking] = useState(null);
  const [saveError, setSaveError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = new Date();

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const rentalDays = calculateRentalDays(
    pickupDate,
    returnDate
  );

  const totalPrice = calculateRentalPrice(
    car?.price || 0,
    rentalDays
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting || createdBooking) return;

    setIsSubmitting(true);
    setSaveError("");

    const validation = validateBooking({
      car,
      pickupDate,
      returnDate,
      existingBookings: bookings,
    });

    const newErrors = { ...validation.errors };

    if (!renterName.trim()) {
      newErrors.renterName = "Please enter your name.";
    }

    if (!renterEmail.trim()) {
      newErrors.renterEmail = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(renterEmail)
    ) {
      newErrors.renterEmail = "Please enter a valid email.";
    }

   if (!renterPhone.trim()) {
     newErrors.renterPhone = "Please enter your phone number.";
   }
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setIsSubmitting(false);
      return;
    }
    try {
      const booking = createBooking({
        car,
        renter: {
          name: renterName.trim(),
          email: renterEmail.trim(),
          phone: renterPhone.trim(),
        },
        pickupDate,
        returnDate,
      });

      const saved = addBooking(booking);

      if (!saved) {
        setSaveError(
          "Your booking could not be saved. Please try again."
        );
        setIsSubmitting(false);
        return;
      }

      setCreatedBooking(booking);
    } catch (error) {
      console.error("Booking creation failed:", error);

      setSaveError(
        "Something went wrong while creating your booking. Please try again."
      );
      setIsSubmitting(false);
    }
  }

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Loading checkout...
      </main>
    );
  }

  if (!car) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6">
        <h1 className="text-2xl font-bold">
          Car Not Found
        </h1>

        <p className="text-gray-500">
          Please select a car before proceeding to checkout.
        </p>

        <Link
          href="/cars"
          className="rounded-lg bg-blue-900 px-5 py-3 text-white"
        >
          Browse Cars
        </Link>
      </main>
    );
  }

  if (createdBooking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
            ✓
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Booking Request Submitted!
          </h1>

          <p className="mt-3 text-gray-600">
            Your request has been saved. The owner still needs
            to review and respond to it.
          </p>

          <div className="my-6 rounded-xl bg-gray-50 p-5 text-left">
            <p className="text-sm text-gray-500">
              Booking Reference
            </p>

            <p className="font-bold">
              {createdBooking.id}
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Booking Status
            </p>

            <p className="font-semibold text-amber-600">
              {createdBooking.status}
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Total Price
            </p>

            <p className="text-xl font-bold">
              {createdBooking.totalPrice.toLocaleString()} ETB
            </p>
          </div>

          <Link
            href="/bookings"
            className="inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            View My Bookings
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href={`/cars/${car.id}`}
          className="text-sm font-medium text-blue-900 hover:underline"
        >
          ← Back to car details
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Complete Your Booking
        </h1>

        <p className="mt-2 text-gray-600">
          Enter your details and select your rental dates.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold">
              Renter Information
            </h2>

            <div>
              <label htmlFor="renter-name" className="mb-2 block font-medium">
                Full Name
              </label>

              <input
                id="renter-name"
                type="text"
                value={renterName}
                onChange={(event) =>
                  setRenterName(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="Enter your full name"
                autoComplete="name"
                aria-invalid={Boolean(errors.renterName)}
                aria-describedby={errors.renterName ? "renter-name-error" : undefined}
              />

              {errors.renterName && (
                <p id="renter-name-error" className="mt-1 text-sm text-red-600">
                  {errors.renterName}
                </p>
              )}
              
            </div>

            <div>
              <label htmlFor="renter-email" className="mb-2 block font-medium">
                Email Address
              </label>

              <input
                id="renter-email"
                type="email"
                value={renterEmail}
                onChange={(event) =>
                  setRenterEmail(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="example@email.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.renterEmail)}
                aria-describedby={errors.renterEmail ? "renter-email-error" : undefined}
              />

              {errors.renterEmail && (
                <p id="renter-email-error" className="mt-1 text-sm text-red-600">
                  {errors.renterEmail}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="renter-phone" className="mb-2 block font-medium">
                Phone Number
              </label>

              <input
                id="renter-phone"
                type="tel"
                value={renterPhone}
                onChange={(event) =>
                  setRenterPhone(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                placeholder="+251 9..."
                autoComplete="tel"
                aria-invalid={Boolean(errors.renterPhone)}
                aria-describedby={errors.renterPhone ? "renter-phone-error" : undefined}
              />

              {errors.renterPhone && (
                <p id="renter-phone-error" className="mt-1 text-sm text-red-600">
                  {errors.renterPhone}
                </p>
              )}
            </div>

            <p className="text-sm text-gray-500">
              Information loaded from your profile.{" "}
              <Link
                href="/renter/profile"
                className="font-semibold text-blue-900 hover:underline"
              >
                Edit profile
              </Link>
            </p>

            <hr />

            <h2 className="text-xl font-bold">
              Rental Dates
            </h2>

            <div>
              <label htmlFor="pickup-date" className="mb-2 block font-medium">
                Pickup Date
              </label>

              <input
                id="pickup-date"
                type="date"
                min={minDate}
                value={pickupDate}
                onChange={(event) =>
                  setPickupDate(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                aria-invalid={Boolean(errors.pickupDate)}
                aria-describedby={errors.pickupDate ? "pickup-date-error" : undefined}
              />

              {errors.pickupDate && (
                <p id="pickup-date-error" className="mt-1 text-sm text-red-600">
                  {errors.pickupDate}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="return-date" className="mb-2 block font-medium">
                Return Date
              </label>

              <input
                id="return-date"
                type="date"
                min={pickupDate || minDate}
                value={returnDate}
                onChange={(event) =>
                  setReturnDate(event.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                aria-invalid={Boolean(errors.returnDate || errors.availability)}
                aria-describedby={
                  errors.returnDate
                    ? "return-date-error"
                    : errors.availability
                      ? "availability-error"
                      : undefined
                }
              />

              {errors.returnDate && (
                <p id="return-date-error" className="mt-1 text-sm text-red-600">
                  {errors.returnDate}
                </p>
              )}
              {errors.availability && (
                <p id="availability-error" className="mt-2 text-sm text-red-600">
                  {errors.availability}
                </p>
              )}
            </div>

            {saveError && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {saveError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || Boolean(createdBooking)}
              className="w-full rounded-xl bg-blue-900 px-6 py-4 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit Booking Request"}
            </button>
          </form>

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">
              Booking Summary
            </h2>

            <img
              src={car.images?.[0] || car.image}
              alt={car.name}
              className="mt-5 h-48 w-full rounded-xl object-cover"
            />

            <h3 className="mt-4 text-xl font-bold">
              {car.name}
            </h3>

            <p className="text-gray-500">
              {car.location}
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Daily Price
                </span>

                <span className="font-semibold">
                  {Number(car.price).toLocaleString()} ETB
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">
                  Rental Days
                </span>

                <span className="font-semibold">
                  {rentalDays}
                </span>
              </div>

              <hr />

              <div className="flex justify-between text-lg">
                <span className="font-bold">
                  Total Price
                </span>

                <span className="font-bold text-blue-900">
                  {totalPrice.toLocaleString()} ETB
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm text-gray-500">
              Your booking will remain a request until the
              owner confirms it.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}