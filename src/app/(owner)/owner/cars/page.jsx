
"use client";

import { useState } from "react";
import { useOwnerCars } from "@/hooks/use-owner-cars";

const emptyForm = {
  name: "",
  category: "Sedan",
  location: "",
  price: "",
  transmission: "Automatic",
  seats: "5",
  imageUrl: "",
  description: "",
};

export default function OwnerCarsPage() {
  const {
    cars,
    addCar,
    updateCar,
    deleteCar,
    isLoaded,
  } = useOwnerCars();

  const [form, setForm] = useState(emptyForm);
  const [editingCarId, setEditingCarId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingCarId(null);
    setShowForm(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (
      !form.name.trim() ||
      !form.location.trim() ||
      !form.price ||
      Number(form.price) <= 0
    ) {
      setMessage("Please enter valid vehicle information.");
      return;
    }

    const vehicleData = {
      name: form.name.trim(),
      category: form.category,
      location: form.location.trim(),
      price: Number(form.price),
      transmission: form.transmission,
      seats: Number(form.seats),
      images: form.imageUrl.trim()
        ? [form.imageUrl.trim()]
        : [],
      description: form.description.trim(),
    };

    const saved = editingCarId
      ? updateCar(editingCarId, vehicleData)
      : addCar(vehicleData);

    if (!saved) {
      setMessage("Could not save the vehicle. Please try again.");
      return;
    }

    setMessage(
      editingCarId
        ? "Vehicle updated successfully."
        : "Vehicle added successfully."
    );

    resetForm();
  }

  function handleEdit(car) {
    setEditingCarId(car.id);

    setForm({
      name: car.name || "",
      category: car.category || "Sedan",
      location: car.location || "",
      price: String(car.price || ""),
      transmission: car.transmission || "Automatic",
      seats: String(car.seats || 5),
      imageUrl: car.images?.[0] || car.image || "",
      description: car.description || "",
    });

    setShowForm(true);
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleDelete(car) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${car.name}?`
    );

    if (!confirmed) {
      return;
    }

    const deleted = deleteCar(car.id);

    setMessage(
      deleted
        ? "Vehicle deleted successfully."
        : "Could not delete the vehicle."
    );
  }

  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading vehicles...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Manage Vehicles
            </h1>

            <p className="mt-2 text-gray-500">
              Add, update, and manage your vehicle listings.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (showForm) {
                resetForm();
              } else {
                setForm(emptyForm);
                setEditingCarId(null);
                setShowForm(true);
              }
            }}
            className="rounded-xl bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            {showForm ? "Close Form" : "+ Add Vehicle"}
          </button>
        </div>

        {/* Feedback Message */}
        {message && (
          <div role="status" aria-live="polite" className="mt-5 rounded-lg bg-blue-50 p-4 text-blue-900">
            {message}
          </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-bold">
              {editingCarId ? "Edit Vehicle" : "Add New Vehicle"}
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">

              <div>
                <label htmlFor="vehicle-name" className="mb-2 block text-sm font-medium">
                  Vehicle Name
                </label>
                <input
                  id="vehicle-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Toyota Corolla"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label htmlFor="vehicle-category" className="mb-2 block text-sm font-medium">
                  Category
                </label>
                <select
                  id="vehicle-category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                >
                  <option>Sedan</option>
                  <option>SUV</option>
                  <option>Hatchback</option>
                  <option>Van</option>
                  <option>Pickup</option>
                  <option>Luxury</option>
                </select>
              </div>

              <div>
                <label htmlFor="vehicle-location" className="mb-2 block text-sm font-medium">
                  Location
                </label>
                <input
                  id="vehicle-location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Bole, Addis Ababa"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label htmlFor="vehicle-price" className="mb-2 block text-sm font-medium">
                  Daily Price (ETB)
                </label>
                <input
                  id="vehicle-price"
                  name="price"
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="2500"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div>
                <label htmlFor="vehicle-transmission" className="mb-2 block text-sm font-medium">
                  Transmission
                </label>
                <select
                  id="vehicle-transmission"
                  name="transmission"
                  value={form.transmission}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                >
                  <option>Automatic</option>
                  <option>Manual</option>
                </select>
              </div>

              <div>
                <label htmlFor="vehicle-seats" className="mb-2 block text-sm font-medium">
                  Number of Seats
                </label>
                <input
                  id="vehicle-seats"
                  name="seats"
                  type="number"
                  min="1"
                  max="50"
                  value={form.seats}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="vehicle-image" className="mb-2 block text-sm font-medium">
                  Image URL (Optional)
                </label>
                <input
                  id="vehicle-image"
                  name="imageUrl"
                  type="url"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/car.jpg"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="vehicle-description" className="mb-2 block text-sm font-medium">
                  Vehicle Description
                </label>
                <textarea
                  id="vehicle-description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe your vehicle..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3"
                />
              </div>

            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-xl bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
              >
                {editingCarId ? "Save Changes" : "Add Vehicle"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-gray-300 px-6 py-3 font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Vehicle Count */}
        <div className="mt-8 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Total Vehicles
          </p>
          <p className="mt-1 text-3xl font-bold text-blue-900">
            {cars.length}
          </p>
        </div>

        {/* Vehicle List */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">

          {cars.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow-sm md:col-span-2">
              <h2 className="text-xl font-semibold">
                No Vehicles Found
              </h2>
              <p className="mt-2 text-gray-500">
                Add your first vehicle to get started.
              </p>
            </div>
          ) : (
            cars.map((car) => (
              <div
                key={car.id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">
                      {car.name}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      {car.category} · {car.location}
                    </p>
                  </div>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    Listed
                  </span>
                </div>

                <p className="mt-5 text-2xl font-bold text-blue-900">
                  {Number(car.price).toLocaleString()} ETB
                  <span className="text-sm font-normal text-gray-500">
                    {" "} / day
                  </span>
                </p>

                <div className="mt-3 text-sm text-gray-600">
                  {car.transmission || "Not specified"} ·{" "}
                  {car.seats || 5} seats
                </div>

                <p className="mt-3 text-sm text-gray-500">
                  {car.description || "No description provided."}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(car)}
                    className="rounded-lg bg-blue-900 px-4 py-2 font-semibold text-white hover:bg-blue-800"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(car)}
                    className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}

        </div>

      </div>
    </main>
  );
}
