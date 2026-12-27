import heroBromo from "@/assets/hero-bromo-hiace.jpg";
import pantaiSine from "@/assets/paket-pantai-sine.jpeg";
import wisataMalang from "@/assets/paket-wisata-malang-2h1m.jpeg";

export type TourPackage = {
  slug: string;
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  price: string;
  priceNote: string;
  duration: string;
  summary: string;
  destinations: string[];
  inclusions: string[];
  details: string[];
  itinerary?: [string, string][];
};

const bromoDestinations = [
  "Sunrise Point (Penanjakan)",
  "Bukit Weddoren",
  "Pasir Berbisik",
  "Savana / Bukit Teletubbies",
  "Kawah Gunung Bromo",
];

const bromoInclusions = [
  "Transportasi dari Malang (AC)",
  "Jeep Bromo",
  "Tiket masuk wisata",
  "Tour guide",
  "Dokumentasi perjalanan",
  "P3K",
  "Air mineral",
];

const bromoItinerary: [string, string][] = [
  ["23.30 - 00.30", "Penjemputan di area Malang (door to door)"],
  ["03.30", "Tiba di basecamp, transfer ke Jeep"],
  ["04.30", "Sunrise di Penanjakan / Weddoren"],
  ["06.30", "Pasir Berbisik & Savana"],
  ["08.00", "Kawah Bromo"],
  ["12.00", "Perjalanan kembali ke Malang"],
];

export const tourPackages: TourPackage[] = [
  {
    slug: "bromo",
    eyebrow: "Paling Populer",
    title: "Open Trip Bromo",
    image: heroBromo,
    imageAlt: "Armada ABM Trans di kawasan Bromo saat sunrise",
    price: "Rp325.000",
    priceNote: "/ orang",
    duration: "1 hari",
    summary:
      "Sunrise Bromo tanpa ribet, sudah termasuk armada dari Malang, Jeep, tiket masuk, guide, dan dokumentasi.",
    destinations: bromoDestinations,
    inclusions: bromoInclusions,
    details: [
      "Penjemputan area Malang door to door",
      "Transfer Jeep menuju sunrise point",
      "Kunjungan Pasir Berbisik, Savana, dan Kawah Bromo",
      "Private trip tersedia dengan jadwal dan armada menyesuaikan kebutuhan",
    ],
    itinerary: bromoItinerary,
  },
  {
    slug: "pantai-sine",
    eyebrow: "Open & Private Trip",
    title: "Pantai Sine",
    image: pantaiSine,
    imageAlt: "Poster paket wisata Pantai Sine ABM Trans",
    price: "Rp190.000",
    priceNote: "/ pax",
    duration: "Full trip",
    summary:
      "Trip pantai selatan Tulungagung dari Malang dengan kapal wisata, snack, air mineral, dan dokumentasi.",
    destinations: ["Goa Watu Pawon", "Pantai Sine", "Cafe JLS Tulungagung"],
    inclusions: [
      "Transport darat Malang - Tulungagung full trip",
      "Kapal wisata Pantai Sine",
      "Snack dan air mineral",
      "Dokumentasi",
    ],
    details: [
      "Titik kumpul Stasiun Malang, Terminal Landungsari, dan searah jalan berangkat",
      "Berangkat sekitar jam 12 malam",
      "Tersedia open trip dan private trip",
    ],
  },
  {
    slug: "eksplor-wisata-malang",
    eyebrow: "2 Hari 1 Malam",
    title: "Eksplor Wisata Malang",
    image: wisataMalang,
    imageAlt: "Poster paket Eksplor Wisata Malang ABM Trans",
    price: "660K",
    priceNote: "/ orang",
    duration: "2 hari 1 malam",
    summary:
      "Paket eksplor Malang untuk liburan lebih lengkap: pantai, air terjun, panorama pegunungan, hingga penginapan.",
    destinations: ["Pantai Malang Selatan", "Tumpak Sewu", "Teras Semeru", "Panorama Kapas Biru"],
    inclusions: [
      "Transport",
      "Tiket wisata",
      "Dokumentasi",
      "P3K",
      "Penginapan",
      "Tour guide",
      "Air mineral",
    ],
    details: [
      "Paket open trip mulai 660K per orang",
      "Paket private trip menyesuaikan jumlah peserta dan kebutuhan",
      "Cocok untuk keluarga, komunitas, dan rombongan kantor",
    ],
  },
  {
    slug: "custom-trip",
    eyebrow: "Custom",
    title: "Custom Trip Jawa Timur",
    image: heroBromo,
    imageAlt: "Armada ABM Trans untuk custom trip Jawa Timur",
    price: "Harga menyesuaikan",
    priceNote: "",
    duration: "Fleksibel",
    summary:
      "Susun sendiri tujuan, durasi, titik jemput, armada, dan fasilitas sesuai kebutuhan perjalanan Anda.",
    destinations: [
      "Bromo",
      "Batu",
      "Malang Selatan",
      "Tumpak Sewu",
      "Ziarah Wali",
      "Rute Jawa Timur lainnya",
    ],
    inclusions: ["Armada sesuai peserta", "Driver berpengalaman", "Rute fleksibel", "Bisa tambah dokumentasi"],
    details: [
      "Bisa one day trip atau multi-day trip",
      "Pilihan armada dari Brio, Innova Reborn, sampai Hiace Premio",
      "Harga final dikonfirmasi admin setelah itinerary disusun",
    ],
  },
];

export function getTourPackage(slug: string) {
  return tourPackages.find((tour) => tour.slug === slug);
}
