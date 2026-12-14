import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Owner · Vehicles"
      title="Edit vehicles from Manage Vehicles"
      description="The existing vehicle management screen contains the supported edit flow. Open it to select and update a vehicle."
      primaryHref="/owner/cars"
      primaryLabel="Manage vehicles"
      secondaryHref="/owner"
      secondaryLabel="Owner dashboard"
    />
  );
}
