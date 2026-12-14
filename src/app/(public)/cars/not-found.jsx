
import RouteNotice from "@/components/ui/RouteNotice";

export default function CarNotFound() {
  return (
    <RouteNotice
      eyebrow="404 · Vehicle not found"
      title="This car is no longer available"
      description="The vehicle may have been removed or the link may be incorrect. Browse the current catalogue to find another car."
      primaryHref="/cars"
      primaryLabel="Browse available cars"
      secondaryHref="/"
      secondaryLabel="Return home"
    />
  );
}
