import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Music2 } from "lucide-react";

import { BookingForm } from "@/components/BookingForm";
import { PageHero, Section, SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { site, waLink } from "@/lib/site";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: "Kontak & Reservasi ABM Trans Malang" },
      {
        name: "description",
        content:
          "Hubungi ABM Trans untuk reservasi travel Malang - Juanda, sewa mobil Malang, dan paket wisata Bromo. Respons cepat via WhatsApp.",
      },
      { property: "og:title", content: "Kontak & Reservasi ABM Trans Malang" },
      {
        property: "og:description",
        content: "WhatsApp, email, dan alamat ABM Trans Malang untuk reservasi perjalanan Anda.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Reservasi & tanya jadwal ABM Trans"
        desc="Admin kami siap membantu memilih jadwal, armada, dan paket yang paling sesuai dengan kebutuhan perjalanan Anda."
      >
        <Button variant="whatsapp" size="lg" asChild>
          <a
            href={waLink("Halo ABM Trans, saya ingin bertanya mengenai layanan perjalanan.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle /> Chat WhatsApp
          </a>
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="Informasi" title="Cara menghubungi kami" />
            <div className="mt-6 space-y-4">
              {[
                { icon: MessageCircle, label: "WhatsApp", value: site.whatsappDisplay },
                { icon: Mail, label: "Email", value: site.email },
                { icon: MapPin, label: "Alamat", value: site.address },
                { icon: Clock, label: "Jam operasional", value: site.operational },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-soft"
                >
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram /> Instagram
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={site.tiktok} target="_blank" rel="noopener noreferrer">
                  <Music2 /> TikTok
                </a>
              </Button>
            </div>
          </div>
          <BookingForm />
        </div>
      </Section>
    </>
  );
}
