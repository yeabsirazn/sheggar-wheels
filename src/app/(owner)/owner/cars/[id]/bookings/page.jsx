import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Owner · Bookings"
      title="Manage requests in Owner Bookings"
      description="Booking review and status actions are available from the existing owner bookings list. This route does not yet provide a per-vehicle booking view."
      primaryHref="/owner/bookings"
      primaryLabel="Open owner bookings"
      secondaryHref="/owner"
      secondaryLabel="Owner dashboard"
    />
  );
}
