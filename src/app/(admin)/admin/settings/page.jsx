
"use client";

import { useEffect, useState } from "react";

import {
  getLocalData,
  setLocalData,
} from "@/lib/storage/local-storage";

const SETTINGS_KEY = "sheggar_wheels_admin_settings";

const DEFAULT_SETTINGS = {
  platformName: "Sheggar Wheels",
  contactEmail: "support@sheggarwheels.com",
  supportPhone: "",
  description: "Find and rent cars in Addis Ababa.",
  currency: "ETB",
  bookingPolicy: "OWNER_APPROVAL",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedSettings = getLocalData(
      SETTINGS_KEY,
      DEFAULT_SETTINGS
    );

    setSettings({
      ...DEFAULT_SETTINGS,
      ...savedSettings,
    });

    setIsLoaded(true);
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  }

  function handleSave(event) {
    event.preventDefault();

    const saved = setLocalData(SETTINGS_KEY, settings);

    if (saved) {
      setMessage("Settings saved successfully.");
    } else {
      setMessage("Could not save settings.");
    }
  }

  function handleReset() {
    const confirmed = window.confirm(
      "Restore all settings to their default values?"
    );

    if (!confirmed) return;

    const saved = setLocalData(SETTINGS_KEY, DEFAULT_SETTINGS);

    if (saved) {
      setSettings(DEFAULT_SETTINGS);
      setMessage("Default settings restored.");
    } else {
      setMessage("Could not restore settings.");
    }
  }

  if (!isLoaded) {
    return <p className="p-8">Loading settings...</p>;
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-6 py-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Platform Settings
        </h1>

        <p className="mt-2 text-gray-600">
          Manage basic platform information and booking preferences.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-xl bg-white p-6 shadow-sm"
      >
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">
            General Information
          </h2>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Platform Name
            </label>

            <input
              name="platformName"
              value={settings.platformName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Contact Email
            </label>

            <input
              type="email"
              name="contactEmail"
              value={settings.contactEmail}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Support Phone
            </label>

            <input
              type="tel"
              name="supportPhone"
              value={settings.supportPhone}
              onChange={handleChange}
              placeholder="Enter support phone number"
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Platform Description
            </label>

            <textarea
              name="description"
              value={settings.description}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>
        </section>

        <hr />

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">
            Booking Preferences
          </h2>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Default Currency
            </label>

            <select
              name="currency"
              value={settings.currency}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            >
              <option value="ETB">ETB - Ethiopian Birr</option>
              <option value="USD">USD - US Dollar</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Booking Approval Policy
            </label>

            <select
              name="bookingPolicy"
              value={settings.bookingPolicy}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            >
              <option value="OWNER_APPROVAL">
                Owner must approve booking
              </option>

              <option value="AUTOMATIC">
                Automatic booking confirmation
              </option>
            </select>

            <p className="mt-2 text-xs text-gray-500">
              This is currently a saved preference only. It does not change
              the booking workflow yet.
            </p>
          </div>
        </section>

        {message && (
          <p className="rounded-lg bg-gray-100 p-3 text-sm font-medium text-gray-700">
            {message}
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Save Settings
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Restore Defaults
          </button>
        </div>
      </form>
    </main>
  );
}
