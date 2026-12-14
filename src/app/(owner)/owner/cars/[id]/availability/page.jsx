import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Owner · Availability"
      title="Availability calendar is not available yet"
      description="There is no separate per-vehicle calendar in the current prototype. Confirmed bookings are used by the existing car search and booking validation to check date conflicts."
      primaryHref="/owner/bookings"
      primaryLabel="Review bookings"
      secondaryHref="/cars"
      secondaryLabel="Browse cars"
    />
  );
}
