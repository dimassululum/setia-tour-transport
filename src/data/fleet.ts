import imgMpv from "@/assets/setia-armada-mpv.jpg";
import imgMinibus from "@/assets/setia-armada-minibus.jpg";
import imgBus from "@/assets/setia-armada-bus.jpg";

export type Vehicle = {
  slug: string;
  name: string;
  badge: string;
  units: string;
  image: string;
  imageAlt: string;
  seats: string;
  scheme: string;
  facilities: string[];
  bestFor: string;
  note: string;
};

export const fleet: Vehicle[] = [
  {
    slug: "mobil-keluarga-mpv",
    name: "Mobil Keluarga / MPV",
    badge: "4–7 Kursi",
    units: "Innova, Avanza, Xpander",
    image: imgMpv,
    imageAlt: "Armada MPV Toyota Innova Setia Tour & Transport di jalur pegunungan Batu Malang",
    seats: "4–7 kursi penumpang (+ sopir)",
    scheme: "Mobil + Sopir (tersedia paket All-In + BBM)",
    facilities: ["AC dingin", "Kabin bersih & nyaman", "Bagasi keluarga"],
    bestFor: "Private trip keluarga, kunjungan bisnis, dan antar-jemput bandara atau stasiun",
    note: "Cocok untuk private trip keluarga, kunjungan bisnis, dan antar-jemput bandara atau stasiun.",
  },
  {
    slug: "minibus-hiace-elf",
    name: "Minibus (Hiace / Elf)",
    badge: "12–19 Kursi",
    units: "Hiace (14–15 seat) · Elf Long (17–19 seat)",
    image: imgMinibus,
    imageAlt: "Armada minibus pariwisata Toyota Hiace di jalur pegunungan Malang",
    seats: "12–19 kursi penumpang (+ sopir)",
    scheme: "Unit + Sopir & Kru (tersedia opsi + BBM)",
    facilities: ["Kabin lega", "AC dingin merata", "Bagasi luas"],
    bestFor: "Liburan keluarga besar, komunitas, atau agenda tim kantor",
    note: "Kabin lega dan AC dingin untuk liburan keluarga besar, komunitas, atau agenda tim kantor.",
  },
  {
    slug: "bus-pariwisata",
    name: "Bus Pariwisata",
    badge: "30–59 Kursi",
    units: "Medium Bus (30–35 seat) · Big Bus (45–59 seat)",
    image: imgBus,
    imageAlt: "Bus pariwisata modern Setia Tour & Transport di Batu Malang",
    seats: "30–59 kursi penumpang (+ kru)",
    scheme: "Unit + Sopir & Kru + BBM (menyesuaikan rute)",
    facilities: ["AC & audio kabin", "Bagasi bawah luas", "Penawaran resmi PT"],
    bestFor: "Corporate gathering, kunjungan dinas, dan study tour sekolah",
    note: "Medium & Big Bus andalan untuk corporate gathering, kunjungan dinas, dan study tour sekolah.",
  },
];

export const fleetServiceHighlights = [
  {
    title: "Private Trip & Keluarga",
    duration: "Harian / multi-hari",
    desc: "Armada eksklusif untuk wisata Bromo, Malang, dan Batu tanpa digabung peserta lain.",
  },
  {
    title: "Antar-Jemput Bandara & Stasiun",
    duration: "Malang · Batu · Surabaya",
    desc: "Penjemputan tepat waktu dari Stasiun Malang, Bandara Abd. Saleh, maupun Juanda Surabaya.",
  },
  {
    title: "Corporate & Kunjungan Dinas",
    duration: "Penawaran resmi PT",
    desc: "Cocok untuk agenda kantor, instansi pemerintahan, dan tamu VIP di bawah PT. SAM JAYA MAKMUR.",
  },
  {
    title: "Study Tour & Luar Kota",
    duration: "Dalam & luar Kota Malang",
    desc: "Minibus hingga Bus Pariwisata lengkap dengan sopir dan kru lokal berpengalaman.",
  },
] as const;
