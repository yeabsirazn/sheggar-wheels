"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNotifications } from "@/hooks/use-notifications";

export default function RenterLayout({ children }) {
  const pathname = usePathname();
  const { unreadCount } = useNotifications("RENTER");
  const isActive = (href) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav aria-label="Renter navigation" className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:flex-row lg:items-center lg:justify-between">

          <Link
            href="/dashboard"
            className="text-xl font-bold tracking-tight text-blue-950"
          >
            Sheggar Wheels
          </Link>

          <div className="flex flex-wrap items-center gap-1 text-sm font-semibold text-gray-700">

            <Link href="/dashboard" aria-current={isActive("/dashboard") ? "page" : undefined} className={`rounded-lg px-3 py-2 hover:text-blue-900 ${isActive("/dashboard") ? "bg-blue-50 text-blue-950" : ""}`}>
              Dashboard
            </Link>

            <Link href="/bookings" aria-current={isActive("/bookings") ? "page" : undefined} className={`rounded-lg px-3 py-2 hover:text-blue-900 ${isActive("/bookings") ? "bg-blue-50 text-blue-950" : ""}`}>
              My Bookings
            </Link>

            <Link href="/renter/profile" aria-current={isActive("/renter/profile") ? "page" : undefined} className={`rounded-lg px-3 py-2 hover:text-blue-900 ${isActive("/renter/profile") ? "bg-blue-50 text-blue-950" : ""}`}>
              My Profile
            </Link>

            <Link
              href="/notifications"
              aria-current={isActive("/notifications") ? "page" : undefined}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 hover:text-blue-900 ${isActive("/notifications") ? "bg-blue-50 text-blue-950" : ""}`}
            >
              Notifications

              {unreadCount > 0 && (
                <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            <Link
              href="/cars"
              className="min-h-11 rounded-lg bg-blue-900 px-4 py-2 text-center text-white hover:bg-blue-800"
            >
              Browse Cars
            </Link>

          </div>
        </div>
      </nav>

      {children}
    </>
  );
}