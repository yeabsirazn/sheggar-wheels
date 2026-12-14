import RouteNotice from "@/components/ui/RouteNotice";

export default function NotFound() {
  return (
    <RouteNotice
      eyebrow="404 · Page not found"
      title="We couldn’t find that page"
      description="The link may be incorrect, or the page may have moved. Browse the available vehicles or return to the homepage."
      primaryHref="/cars"
      primaryLabel="Browse cars"
      secondaryHref="/"
      secondaryLabel="Go to homepage"
    />
  );
}
