
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { name: "Dashboard", href: "/admin" },
  { name: "Users", href: "/admin/users" },
  { name: "Cars", href: "/admin/cars" },
  { name: "Bookings", href: "/admin/bookings" },
  { name: "Reviews", href: "/admin/reviews" },
  { name: "Listings", href: "/admin/listings" },
  { name: "Disputes", href: "/admin/disputes" },
  { name: "Announcements", href: "/admin/announcements" },
  { name: "Reports", href: "/admin/reports" },
  { name: "Settings", href: "/admin/settings" },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <Link href="/admin">
              <span className="block text-2xl font-bold text-blue-900">
                Sheggar Wheels
              </span>
              <p className="text-xs font-semibold text-gray-500">
                ADMINISTRATION PANEL
              </p>
            </Link>

            <nav
              aria-label="Admin navigation"
              className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
            >
              {navigationLinks.map((link) => {
                const isActive =
                  (link.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                      isActive
                        ? "bg-blue-900 text-white"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}
