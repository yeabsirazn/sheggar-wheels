import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Owner · Vehicles"
      title="Add a vehicle from Manage Vehicles"
      description="Vehicle creation is available from the existing vehicle management screen. Open that page and use “Add Vehicle” to keep the current local-storage workflow."
      primaryHref="/owner/cars"
      primaryLabel="Manage vehicles"
      secondaryHref="/owner"
      secondaryLabel="Owner dashboard"
    />
  );
}
