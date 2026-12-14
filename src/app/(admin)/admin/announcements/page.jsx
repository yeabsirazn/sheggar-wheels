import RouteNotice from "@/components/ui/RouteNotice";

export default function Page() {
  return (
    <RouteNotice
      eyebrow="Admin · Announcements"
      title="Announcements are not available yet"
      description="The prototype does not currently provide tools to create or publish platform announcements."
      primaryHref="/admin"
      primaryLabel="Admin dashboard"
      secondaryHref="/admin/settings"
      secondaryLabel="Platform settings"
    />
  );
}
