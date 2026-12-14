import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Create an account"
      title="Account creation is not available yet"
      description="Sign-up and authentication have not been implemented in this prototype. No account information will be collected here; use the available renter and booking screens to explore the current workflow."
      primaryHref="/cars"
      primaryLabel="Browse cars"
      secondaryHref="/"
      secondaryLabel="Return home"
    />
  );
}
