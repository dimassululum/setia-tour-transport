import imgMpv from "@/assets/setia-armada-mpv-batu.jpg";
import imgMinibus from "@/assets/setia-armada-minibus.jpg";
import imgBus from "@/assets/setia-armada-bus.jpg";

export type Vehicle = {
  slug: string;
  name: string;
  badge: string;
  image: string;
  imageAlt: string;
  seats: string;
  serviceMode: string;
  facilities: string[];
  bestFor: string;
  note: string;
};

export const fleet: Vehicle[] = [
  {
    slug: "mobil-keluarga-mpv",
    name: "Mobil Keluarga / MPV",
    badge: "2–6 Penumpang",
    image: imgMpv,
    imageAlt: "Perjalanan wisata dengan mobil keluarga di dataran tinggi Batu Malang",
    seats: "2–6 penumpang + sopir",
    serviceMode: "Termasuk Sopir Lokal",
    facilities: ["AC dingin", "Kabin bersih & nyaman", "Bagasi keluarga", "Dalam & luar kota"],
    bestFor: "Private trip keluarga, kunjungan bisnis, dan antar-jemput bandara atau stasiun",
    note: "Cocok untuk private trip keluarga, kunjungan bisnis, dan antar-jemput bandara atau stasiun.",
  },
  {
    slug: "minibus-hiace-elf",
    name: "Minibus (Hiace / Elf)",
    badge: "Rombongan Kecil–Menengah",
    image: imgMinibus,
    imageAlt: "Armada minibus pariwisata di jalur pegunungan Malang",
    seats: "Rombongan kecil–menengah + sopir",
    serviceMode: "Termasuk Sopir & Kru",
    facilities: ["Kabin lega", "AC dingin merata", "Kursi nyaman jarak jauh", "Bagasi luas"],
    bestFor: "Liburan keluarga besar, komunitas, atau agenda tim kantor",
    note: "Kabin lega dan AC dingin untuk liburan keluarga besar, komunitas, atau agenda tim kantor.",
  },
  {
    slug: "bus-pariwisata",
    name: "Bus Pariwisata",
    badge: "Rombongan Besar",
    image: imgBus,
    imageAlt: "Bus pariwisata modern Setia Tour & Transport di Batu Malang",
    seats: "Medium & Big Bus + kru",
    serviceMode: "Termasuk Sopir & Kru",
    facilities: ["Medium & Big Bus", "AC & audio kabin", "Bagasi bawah luas", "Administrasi resmi PT"],
    bestFor: "Corporate gathering, kunjungan dinas, dan study tour sekolah",
    note: "Medium & Big Bus andalan untuk corporate gathering, kunjungan dinas, dan study tour sekolah.",
  },
];

export const fleetServiceHighlights = [
  {
    title: "Private Trip & Keluarga",
    duration: "Fleksibel harian / multi-hari",
    desc: "Armada eksklusif untuk wisata Bromo, Malang, dan Batu tanpa digabung peserta lain.",
  },
  {
    title: "Antar-Jemput Bandara & Stasiun",
    duration: "Malang · Batu · Surabaya",
    desc: "Penjemputan tepat waktu dari Stasiun Malang, Bandara Abd. Saleh, maupun Juanda Surabaya.",
  },
  {
    title: "Corporate & Kunjungan Dinas",
    duration: "Dukungan penawaran resmi PT",
    desc: "Cocok untuk agenda kantor, instansi pemerintahan, dan tamu VIP di bawah PT. SAM JAYA MAKMUR.",
  },
  {
    title: "Study Tour & Luar Kota",
    duration: "Dalam & luar Kota Malang",
    desc: "Minibus hingga Bus Pariwisata lengkap dengan sopir dan kru lokal berpengalaman.",
  },
] as const;
