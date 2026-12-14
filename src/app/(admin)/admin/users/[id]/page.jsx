import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Admin · Users"
      title="User details are not available yet"
      description="User search and status management are available in the user list. This route does not yet provide a separate user detail view."
      primaryHref="/admin/users"
      primaryLabel="Open user management"
      secondaryHref="/admin"
      secondaryLabel="Admin dashboard"
    />
  );
}
