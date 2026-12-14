import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Owner · Support"
      title="Dispute management is not available yet"
      description="The prototype does not currently include a dispute workflow. Booking requests and their statuses can still be reviewed in Owner Bookings."
      primaryHref="/owner/bookings"
      primaryLabel="Review bookings"
      secondaryHref="/owner"
      secondaryLabel="Owner dashboard"
    />
  );
}
