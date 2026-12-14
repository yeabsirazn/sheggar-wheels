
"use client";

import { useMemo, useState } from "react";
import { useOwnerCars } from "@/hooks/use-owner-cars";

export default function AdminCarsPage() {
  const { cars, updateCar, deleteCar, isLoaded } = useOwnerCars();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        (car.name || "").toLowerCase().includes(searchTerm) ||
        (car.location || "").toLowerCase().includes(searchTerm);

      const matchesCategory =
        categoryFilter === "ALL" ||
        car.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [cars, search, categoryFilter]);

  function handleToggleStatus(car) {
    const nextStatus = car.status === "INACTIVE" ? "ACTIVE" : "INACTIVE";

    const saved = updateCar(car.id, {
      status: nextStatus,
    });

    if (!saved) {
      alert("Could not update vehicle status.");
    }
  }

  function handleDeleteCar(car) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${car.name}?`
    );

    if (!confirmed) return;

    const deleted = deleteCar(car.id);

    if (!deleted) {
      alert("Could not delete this vehicle.");
    }
  }

  if (!isLoaded) {
    return <p className="p-8">Loading vehicles...</p>;
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Vehicle Management
        </h1>
        <p className="mt-2 text-gray-600">
          Review and manage vehicle listings on the platform.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Vehicles</p>
          <p className="mt-2 text-2xl font-bold">{cars.length}</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Listings</p>
          <p className="mt-2 text-2xl font-bold">
            {cars.filter((car) => car.status !== "INACTIVE").length}
          </p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Inactive Listings</p>
          <p className="mt-2 text-2xl font-bold">
            {cars.filter((car) => car.status === "INACTIVE").length}
          </p>
        </div>
      </div>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            aria-label="Search vehicles by name or location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by vehicle or location..."
            className="w-full rounded-lg border border-gray-300 px-4 py-2"
          />

          <select
            aria-label="Filter vehicles by category"
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-2"
          >
            <option value="ALL">All Categories</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Hatchback">Hatchback</option>
            <option value="Van">Van</option>
            <option value="Pickup">Pickup</option>
          </select>
        </div>

        <p className="mb-4 text-sm text-gray-500">
          Showing {filteredCars.length} of {cars.length} vehicles
        </p>

        {filteredCars.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No vehicles found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-3">Vehicle</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Daily Price</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCars.map((car) => (
                  <tr key={car.id} className="border-t">
                    <td className="p-3 font-semibold">{car.name}</td>
                    <td className="p-3">{car.category || "N/A"}</td>
                    <td className="p-3">{car.location || "N/A"}</td>
                    <td className="p-3">
                      {Number(car.price || 0).toLocaleString()} ETB
                    </td>
                    <td className="p-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          car.status === "INACTIVE"
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {car.status || "ACTIVE"}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleToggleStatus(car)}
                          className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100"
                        >
                          {car.status === "INACTIVE"
                            ? "Activate"
                            : "Deactivate"}
                        </button>

                        <button
                          onClick={() => handleDeleteCar(car)}
                          className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
