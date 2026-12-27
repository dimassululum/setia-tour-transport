import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { site, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FloatingWhatsApp() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/" || pathname === "";
  const [heroVisible, setHeroVisible] = useState(isHome);
  const [consultVisible, setConsultVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero-section");
    const hideTargets = Array.from(
      document.querySelectorAll<HTMLElement>("#konsultasi, [data-hide-fab='true']"),
    );

    setHeroVisible(Boolean(heroEl));
    setConsultVisible(false);

    if (typeof IntersectionObserver === "undefined") {
      setHeroVisible(false);
      return;
    }

    const observers: IntersectionObserver[] = [];

    if (heroEl) {
      const heroObserver = new IntersectionObserver(
        ([entry]) => {
          setHeroVisible(Boolean(entry?.isIntersecting));
        },
        { threshold: 0.15 },
      );
      heroObserver.observe(heroEl);
      observers.push(heroObserver);
    }

    if (hideTargets.length > 0) {
      const visibleSet = new Set<Element>();
      const hideObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibleSet.add(entry.target);
            else visibleSet.delete(entry.target);
          });
          setConsultVisible(visibleSet.size > 0);
        },
        { threshold: 0.15 },
      );
      hideTargets.forEach((el) => hideObserver.observe(el));
      observers.push(hideObserver);
    }

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [pathname]);

  const visible = !heroVisible && !consultVisible;

  return (
    <a
      href={waLink(
        `Halo ${site.name},\n\nSaya ingin konsultasi mengenai paket wisata atau sewa armada di Malang / Batu / Bromo.\n\nTerima kasih.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Konsultasi ${site.name} via WhatsApp`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      title="Konsultasi via WhatsApp"
      className={cn(
        "fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp/95",
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-90 opacity-0",
      )}
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
