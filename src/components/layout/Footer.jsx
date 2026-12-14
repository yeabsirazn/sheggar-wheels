
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 px-6 pt-16 text-white">

      <div className="mx-auto grid max-w-7xl gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link href="/" className="text-2xl font-bold">
            Sheggar<span className="text-orange-500">Wheels</span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300">
            A convenient way to discover and rent cars from
            trusted local car owners in Addis Ababa.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold">
            Quick Links
          </h3>

          <ul className="mt-5 space-y-3 text-sm text-gray-300">
            <li>
              <Link href="/" className="hover:text-orange-400">
                Home
              </Link>
            </li>

            <li>
              <Link href="/cars" className="hover:text-orange-400">
                Browse Cars
              </Link>
            </li>

            <li>
              <Link href="/#how-it-works" className="hover:text-orange-400">
                How It Works
              </Link>
            </li>
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="text-lg font-semibold">
            Account
          </h3>

          <ul className="mt-5 space-y-3 text-sm text-gray-300">
            <li>
              <Link href="/signin" className="hover:text-orange-400">
                Sign In
              </Link>
            </li>

            <li>
              <Link href="/signup" className="hover:text-orange-400">
                Create Account
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold">
            Contact Us
          </h3>

          <ul className="mt-5 space-y-3 text-sm text-gray-300">
            <li>Addis Ababa, Ethiopia</li>
            <li>support@sheggarwheels.com</li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-blue-800 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Sheggar Wheels. All rights reserved.
      </div>

    </footer>
  );
}
