
import Link from "next/link";

const renterSteps = [
  {
    number: "01",
    title: "Browse Cars",
    description:
      "Explore available cars and compare prices, locations, and features.",
  },
  {
    number: "02",
    title: "Request a Booking",
    description:
      "Choose your rental dates and send a booking request to the car owner.",
  },
  {
    number: "03",
    title: "Check Your Request",
    description:
      "Track whether the owner approves or declines your request from My Bookings.",
  },
  {
    number: "04",
    title: "Plan Your Journey",
    description:
      "After approval, coordinate your rental directly with the vehicle owner.",
  },
];

const ownerSteps = [
  {
    number: "01",
    title: "Open Owner Tools",
    description:
      "Use the prototype owner dashboard to manage listings and booking requests.",
  },
  {
    number: "02",
    title: "List Your Car",
    description:
      "Add your car details, photos, location, and daily rental price.",
  },
  {
    number: "03",
    title: "Manage Bookings",
    description:
      "Receive rental requests and accept or decline them.",
  },
  {
    number: "04",
    title: "Track Confirmed Bookings",
    description:
      "Review confirmed booking values; payment processing is not available in this prototype.",
  },
];

function StepList({ steps }) {
  return (
    <div className="mt-8 space-y-6">
      {steps.map((step) => (
        <div key={step.number} className="flex gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-900">
            {step.number}
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">
              {step.title}
            </h4>

            <p className="mt-1 text-sm leading-6 text-gray-600">
              {step.description}
            </p>
          </div>

        </div>
      ))}
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-gray-50 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-orange-600">
            SIMPLE AND CONVENIENT
          </p>

          <h2 className="mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
            How Sheggar Wheels Works
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
                Whether you need a car or want to list a vehicle,
                Sheggar Wheels makes the current prototype workflows easy to explore.
          </p>
        </div>

        {/* Two user types */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">

          {/* Renters */}
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="text-3xl">🚗</div>

            <h3 className="mt-4 text-2xl font-bold text-blue-950">
              For Renters
            </h3>

            <p className="mt-2 text-gray-600">
              Find the right car and enjoy your journey.
            </p>

            <StepList steps={renterSteps} />

            <Link
              href="/cars"
              className="mt-8 inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Find a Car
            </Link>
          </div>

          {/* Owners */}
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <div className="text-3xl">🔑</div>

            <h3 className="mt-4 text-2xl font-bold text-blue-950">
              For Car Owners
            </h3>

            <p className="mt-2 text-gray-600">
              Manage your vehicle listing and review booking requests.
            </p>

            <StepList steps={ownerSteps} />

            <Link
              href="/owner"
              className="mt-8 inline-block rounded-lg border border-blue-900 px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50"
            >
              View Owner Tools
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}