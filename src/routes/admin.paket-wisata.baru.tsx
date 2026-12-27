import { createFileRoute } from "@tanstack/react-router";

import { TourPackageForm } from "@/components/admin/TourPackageForm";

export const Route = createFileRoute("/admin/paket-wisata/baru")({
  head: () => ({ meta: [{ title: "Tambah Paket Wisata — ABM Trans CMS" }] }),
  component: () => <TourPackageForm />,
});
