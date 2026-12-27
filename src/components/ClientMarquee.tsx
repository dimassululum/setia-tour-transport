import pertaminaLogo from "@/assets/clients/pertamina.svg";
import indofoodLogo from "@/assets/clients/indofood.svg";
import telkomLogo from "@/assets/clients/telkom.svg";
import kemendagLogo from "@/assets/clients/kemendag.svg";
import homecreditLogo from "@/assets/clients/homecredit.svg";
import superindoLogo from "@/assets/clients/superindo.svg";
import puprLogo from "@/assets/clients/pupr.svg";
import jabarLogo from "@/assets/clients/jabar.svg";
import rsMoewardiLogo from "@/assets/clients/rs-moewardi.png";
import sman81Logo from "@/assets/clients/sman81.png";
import bpkPenaburLogo from "@/assets/clients/bpk-penabur.png";
import itnMalangLogo from "@/assets/clients/itn-malang.png";

type ClientLogoItem = {
  name: string;
  src: string;
  label?: string;
  logoClassName?: string;
};

const rowOneClients: ClientLogoItem[] = [
  {
    name: "PT. Pertamina",
    src: pertaminaLogo,
    logoClassName: "h-7 w-auto max-w-[138px]",
  },
  {
    name: "PT. Indofood",
    src: indofoodLogo,
    logoClassName: "h-6 w-auto max-w-[126px]",
  },
  {
    name: "PT. Telkom Indonesia",
    src: telkomLogo,
    logoClassName: "h-6 w-auto max-w-[144px]",
  },
  {
    name: "Kemendag RI",
    src: kemendagLogo,
    logoClassName: "h-8 w-auto max-w-[148px]",
  },
  {
    name: "Home Credit Indonesia",
    src: homecreditLogo,
    logoClassName: "h-7 w-auto max-w-[126px]",
  },
  {
    name: "PT. Superindo",
    src: superindoLogo,
    label: "Super Indo",
    logoClassName: "h-8 w-8",
  },
];

const rowTwoClients: ClientLogoItem[] = [
  {
    name: "Dinas PUPR Subang",
    src: puprLogo,
    label: "Dinas PUPR Subang",
    logoClassName: "h-8 w-8",
  },
  {
    name: "Dinas BPTPN Jabar",
    src: jabarLogo,
    label: "Dinas BPTPN Jabar",
    logoClassName: "h-8 w-auto",
  },
  {
    name: "RSUD Dr. Moewardi",
    src: rsMoewardiLogo,
    label: "RSUD Dr. Moewardi",
    logoClassName: "h-8 w-8",
  },
  {
    name: "SMA 81 Jakarta",
    src: sman81Logo,
    label: "SMA 81 Jakarta",
    logoClassName: "h-8 w-8",
  },
  {
    name: "BPK PENABUR",
    src: bpkPenaburLogo,
    label: "BPK PENABUR",
    logoClassName: "h-8 w-auto",
  },
  {
    name: "ITN Malang",
    src: itnMalangLogo,
    label: "ITN Malang",
    logoClassName: "h-8 w-auto",
  },
];

function LogoCard({ item }: { item: ClientLogoItem }) {
  return (
    <div
      title={item.name}
      className="flex h-15 shrink-0 items-center justify-center gap-2.5 rounded-xl bg-white px-5 shadow-sm ring-1 ring-white/15 sm:h-16"
    >
      <img
        src={item.src}
        alt={item.name}
        loading="lazy"
        className={`${item.logoClassName ?? "h-7 w-auto"} shrink-0 object-contain`}
      />
      {item.label && (
        <span className="whitespace-nowrap text-xs font-semibold text-navy">
          {item.label}
        </span>
      )}
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: ClientLogoItem[];
  reverse?: boolean;
}) {
  const repeatedHalf = [...items, ...items];

  return (
    <div className="marquee-container marquee-mask overflow-hidden py-1">
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        <div className="flex shrink-0 items-center gap-3.5 pr-3.5">
          {repeatedHalf.map((item, idx) => (
            <LogoCard key={`a-${item.name}-${idx}`} item={item} />
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-3.5 pr-3.5" aria-hidden="true">
          {repeatedHalf.map((item, idx) => (
            <LogoCard key={`b-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClientMarquee() {
  return (
    <div className="space-y-3.5" aria-label="Logo klien perusahaan, instansi, dan pendidikan">
      <MarqueeRow items={rowOneClients} />
      <MarqueeRow items={rowTwoClients} reverse />
    </div>
  );
}
