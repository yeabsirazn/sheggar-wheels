import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Admin · Disputes"
      title="Dispute details are not available"
      description="Dispute records and their detail workflow are not implemented in the current prototype."
      primaryHref="/admin/disputes"
      primaryLabel="Back to disputes"
      secondaryHref="/admin"
      secondaryLabel="Admin dashboard"
    />
  );
}
