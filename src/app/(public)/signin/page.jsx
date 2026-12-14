import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Renter account"
      title="Sign-in is not available yet"
      description="Authentication is not connected in this local prototype, so we can’t sign you in or create an account. You can still browse cars and submit a booking request using the existing prototype workflow."
      primaryHref="/cars"
      primaryLabel="Browse cars"
      secondaryHref="/"
      secondaryLabel="Return home"
    />
  );
}
