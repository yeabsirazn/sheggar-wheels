import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Admin · Listings"
      title="Review listings in Vehicle Management"
      description="The current prototype provides listing search, status changes, and removal from the Vehicle Management screen."
      primaryHref="/admin/cars"
      primaryLabel="Open vehicle management"
      secondaryHref="/admin"
      secondaryLabel="Admin dashboard"
    />
  );
}
