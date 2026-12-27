import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/kontak")({
  beforeLoad: () => {
    throw redirect({ to: "/tentang-kami", hash: "kontak" });
  },
  component: () => null,
});
