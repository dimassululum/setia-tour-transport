import { createFileRoute } from "@tanstack/react-router";

import { SystemSettings } from "@/components/admin/SystemSettings";

export const Route = createFileRoute("/admin/pengaturan")({
  head: () => ({
    meta: [
      { title: "Pengaturan Sistem — ABM Trans CMS" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SystemSettings,
});
