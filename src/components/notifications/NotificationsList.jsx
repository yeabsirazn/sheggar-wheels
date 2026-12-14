
"use client";

import Link from "next/link";
import { useNotifications } from "@/hooks/use-notifications";

export default function NotificationsList({ role = "RENTER" }) {
  const {
    notifications,
    unreadCount,
    isLoaded,
    markAsRead,
    markAllAsRead,
  } = useNotifications(role);

  const sortedNotifications = [...notifications].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );

  const bookingLink =
    role === "OWNER" ? "/owner/bookings" : "/bookings";

  if (!isLoaded) {
    return (
      <main className="p-10 text-center">
        Loading notifications...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Notifications
            </h1>
            <p className="mt-2 text-gray-500">
              You have {unreadCount} unread notification(s).
            </p>
          </div>

          <button
            type="button"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="rounded-lg bg-blue-900 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Mark all as read
          </button>
        </div>

        {sortedNotifications.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              No notifications yet
            </h2>
            <p className="mt-2 text-gray-500">
              Important booking updates will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {sortedNotifications.map((notification) => (
              <article
                key={notification.id}
                className={`rounded-xl border bg-white p-5 shadow-sm ${
                  notification.isRead
                    ? "border-gray-200"
                    : "border-blue-300"
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-bold text-gray-900">
                        {notification.title}
                      </h2>

                      {!notification.isRead && (
                        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                          Unread
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-gray-600">
                      {notification.message}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      {new Date(
                        notification.createdAt
                      ).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={bookingLink}
                      onClick={() => {
                        if (!notification.isRead) {
                          markAsRead(notification.id);
                        }
                      }}
                      className="text-sm font-semibold text-blue-900 hover:underline"
                    >
                      View bookings
                    </Link>

                    {!notification.isRead && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Mark as read
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
