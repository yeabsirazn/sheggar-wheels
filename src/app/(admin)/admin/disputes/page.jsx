import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Admin · Disputes"
      title="Dispute management is not available yet"
      description="This prototype does not include a dispute review or resolution workflow. Existing bookings can be inspected from Booking Management."
      primaryHref="/admin/bookings"
      primaryLabel="Open booking management"
      secondaryHref="/admin"
      secondaryLabel="Admin dashboard"
    />
  );
}
