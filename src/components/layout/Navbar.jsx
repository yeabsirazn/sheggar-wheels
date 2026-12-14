"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Cars", href: "/cars" },
  { label: "How It Works", href: "/#how-it-works" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function isActive(href) {
    if (href === "/") return pathname === "/";
    if (href === "/cars") return pathname === "/cars" || pathname.startsWith("/cars/");
    return false;
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b border-gray-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4"
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-blue-950 sm:text-2xl"
        >
          Sheggar<span className="text-orange-600">Wheels</span>
        </Link>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
          >
            {isMenuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div
          id="primary-navigation"
          className={`${isMenuOpen ? "flex" : "hidden"} w-full flex-col gap-3 border-t border-gray-100 pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:pt-0`}
        >
          <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-7">
            {navigationLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                    active
                      ? "bg-blue-50 text-blue-950 md:bg-transparent"
                      : "text-gray-700 hover:bg-gray-50 hover:text-blue-900 md:hover:bg-transparent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 border-t border-gray-100 pt-3 sm:flex-row md:border-0 md:pt-0">
            <Link
              href="/signin"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
