
"use client";

import { useEffect, useMemo, useState } from "react";
import usersData from "@/data/users";
import {
  getLocalData,
  setLocalData,
} from "@/lib/storage/local-storage";

const USERS_STORAGE_KEY = "sheggar_wheels_admin_users";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isLoaded, setIsLoaded] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    const savedUsers = getLocalData(
      USERS_STORAGE_KEY,
      usersData
    );

    setUsers(savedUsers);
    setIsLoaded(true);
  }, []);

  function updateUserStatus(userId) {
    const updatedUsers = users.map((user) =>
      user.id === userId
        ? {
            ...user,
            status:
              user.status === "ACTIVE"
                ? "SUSPENDED"
                : "ACTIVE",
          }
        : user
    );

    const saved = setLocalData(
      USERS_STORAGE_KEY,
      updatedUsers
    );

    if (!saved) {
      setSaveError("Could not save the user status.");
      return;
    }

    setUsers(updatedUsers);
    setSaveError("");
  }

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.includes(search);

      const roleMatch =
        roleFilter === "ALL" || user.role === roleFilter;

      const statusMatch =
        statusFilter === "ALL" || user.status === statusFilter;

      return searchMatch && roleMatch && statusMatch;
    });
  }, [users, search, roleFilter, statusFilter]);

  const activeUsers = users.filter(
    (user) => user.status === "ACTIVE"
  ).length;

  const suspendedUsers = users.filter(
    (user) => user.status === "SUSPENDED"
  ).length;

  if (!isLoaded) {
    return <main className="p-10 text-center">Loading users...</main>;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          User Management
        </h1>
        <p className="mt-2 text-gray-500">
          View and manage platform users.
        </p>
      </div>

      {saveError && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {saveError}
        </p>
      )}

      <section className="mt-8 grid gap-5 sm:grid-cols-3">
        <StatCard title="Total Users" value={users.length} />
        <StatCard title="Active Users" value={activeUsers} />
        <StatCard title="Suspended Users" value={suspendedUsers} />
      </section>

      <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <input
            type="search"
            aria-label="Search users"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email or phone..."
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-900"
          />

          <select
            aria-label="Filter users by role"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm"
          >
            <option value="ALL">All Roles</option>
            <option value="OWNER">Owner</option>
            <option value="RENTER">Renter</option>
            <option value="ADMIN">Admin</option>
          </select>

          <select
            aria-label="Filter users by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3 text-sm"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-5">
          <h3 className="font-bold text-gray-900">
            Users ({filteredUsers.length})
          </h3>
        </div>

        {filteredUsers.length === 0 ? (
          <p className="p-8 text-center text-gray-500">
            No users found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-4">User</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Joined</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-t border-gray-100">
                    <td className="p-4">
                      <p className="font-semibold text-gray-900">
                        {user.name}
                      </p>
                      <p className="text-gray-500">{user.email}</p>
                    </td>

                    <td className="p-4">{user.phone}</td>

                    <td className="p-4">{user.role}</td>

                    <td className="p-4">{user.joinedAt}</td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          user.status === "ACTIVE"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => updateUserStatus(user.id)}
                        className="font-semibold text-blue-900 hover:underline"
                      >
                        {user.status === "ACTIVE"
                          ? "Suspend"
                          : "Activate"}
                      </button>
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

function StatCard({ title, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-3 text-2xl font-bold text-blue-900">{value}</p>
    </div>
  );
}

