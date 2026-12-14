import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Owner · Earnings"
      title="Earnings summary is on your dashboard"
      description="The current dashboard totals confirmed booking values only. It is an estimate based on saved booking data, not verified payments or collected income; a separate earnings ledger is not implemented."
      primaryHref="/owner"
      primaryLabel="View owner dashboard"
      secondaryHref="/owner/bookings"
      secondaryLabel="Review bookings"
    />
  );
}
