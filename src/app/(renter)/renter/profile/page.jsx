
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const PROFILE_KEY = "sheggar_wheels_renter_profile";

const EMPTY_PROFILE = {
  fullName: "",
  email: "",
  phone: "",
};

export default function RenterProfilePage() {
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [isLoaded, setIsLoaded] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem(PROFILE_KEY);

      if (savedProfile) {
        setProfile({
          ...EMPTY_PROFILE,
          ...JSON.parse(savedProfile),
        });
      }
    } catch (error) {
      console.error("Could not load renter profile:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setProfile((current) => ({
      ...current,
      [name]: value,
    }));

    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!profile.fullName.trim() ||
        !profile.email.trim() ||
        !profile.phone.trim()) {
      setMessage("Please complete all profile fields.");
      return;
    }

    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      setMessage("Your profile has been saved successfully.");
    } catch (error) {
      console.error("Could not save renter profile:", error);
      setMessage("Unable to save your profile. Please try again.");
    }
  }

  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading your profile...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <Link
            href="/dashboard"
            className="font-semibold text-blue-900 hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="mt-5 text-3xl font-bold text-gray-900">
            My Profile
          </h1>

          <p className="mt-2 text-gray-600">
            Manage your personal contact information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl bg-white p-8 shadow-sm"
        >
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block font-semibold text-gray-700"
            >
              Full Name
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={profile.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-900"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-semibold text-gray-700"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-900"
              required
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block font-semibold text-gray-700"
            >
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={profile.phone}
              onChange={handleChange}
              placeholder="+251 9..."
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-900"
              required
            />
          </div>

          {message && (
            <p
              role="status"
              className="text-sm font-medium text-blue-800"
            >
              {message}
            </p>
          )}

          <div className="flex flex-wrap gap-4">
            <button
              type="submit"
              className="rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Save Profile
            </button>

            <Link
              href="/dashboard"
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
