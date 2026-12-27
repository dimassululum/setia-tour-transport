import { createFileRoute, notFound } from "@tanstack/react-router";

import { TourPackageForm } from "@/components/admin/TourPackageForm";
import { getTourPackage } from "@/data/tours";

export const Route = createFileRoute("/admin/paket-wisata/$slug")({
  loader: ({ params }) => {
    const tour = getTourPackage(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `Edit ${loaderData.tour.title} — ABM Trans CMS` : "Paket tidak ditemukan" }],
  }),
  component: EditTourPackage,
});

function EditTourPackage() {
  const { tour } = Route.useLoaderData();
  return <TourPackageForm tour={tour} />;
}
