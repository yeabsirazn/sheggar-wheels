
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNotifications } from "@/hooks/use-notifications";

const navigationLinks = [
  {
    name: "Dashboard",
    href: "/owner",
  },
  {
    name: "Bookings",
    href: "/owner/bookings",
  },
  {
    name: "Vehicles",
    href: "/owner/cars",
  },
  {
    name: "Earnings",
    href: "/owner/earnings",
  },
  {
    name: "Reviews",
    href: "/owner/reviews",
  },
  {
    name: "Disputes",
    href: "/owner/disputes",
  },
  {
    name: "Notifications",
    href: "/owner/notifications",
  },
];

export default function OwnerLayout({ children }) {
  const pathname = usePathname();
  const { unreadCount } = useNotifications("OWNER");

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

          <Link
            href="/owner"
            className="text-2xl font-bold text-blue-900"
          >
            Sheggar Wheels
          </Link>

          <nav
            aria-label="Owner navigation"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap"
          >
            {navigationLinks.map((link) => {
              const isActive =
                (link.href === "/owner"
                  ? pathname === "/owner"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                    isActive
                      ? "bg-blue-900 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {link.name}

                  {link.name === "Notifications" &&
                    unreadCount > 0 && (
                      <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                        {unreadCount}
                      </span>
                    )}
                </Link>
              );
            })}
          </nav>

        </div>
      </header>

      {children}
    </div>
  );
}
