import hiace from "@/assets/fleet-hiace.jpg";
import innova from "@/assets/fleet-innova.jpg";
import avanza from "@/assets/fleet-avanza.jpg";

export type Vehicle = {
  slug: string;
  name: string;
  image: string;
  seats: string;
  transmission: string;
  facilities: string[];
  bestFor: string;
  note: string;
};

export const fleet: Vehicle[] = [
  {
    slug: "hiace-premio",
    name: "Toyota Hiace Premio",
    image: hiace,
    seats: "14 penumpang + driver",
    transmission: "Manual",
    facilities: ["AC double blower", "Reclining seat", "Captain seat depan", "Bagasi luas"],
    bestFor: "Rombongan besar, ziarah, tour Jawa - Bali",
    note: "Unit tahun muda, kabin tinggi & lega",
  },
  {
    slug: "hiace-commuter",
    name: "Toyota Hiace Commuter",
    image: hiace,
    seats: "15 penumpang + driver",
    transmission: "Manual",
    facilities: ["AC dingin", "Audio system", "Bagasi belakang", "Charger"],
    bestFor: "Study tour, gathering kantor, komunitas",
    note: "Pilihan paling efisien untuk rombongan",
  },
  {
    slug: "innova-reborn",
    name: "Toyota Innova Reborn",
    image: innova,
    seats: "6 - 7 penumpang",
    transmission: "Manual / Matic",
    facilities: ["AC double blower", "Kabin senyap", "Bagasi cukup", "USB charger"],
    bestFor: "Keluarga, perjalanan bisnis, antar bandara",
    note: "Paling nyaman untuk jarak jauh",
  },
  {
    slug: "avanza-xenia",
    name: "Avanza / Xenia",
    image: avanza,
    seats: "6 - 7 penumpang",
    transmission: "Manual / Matic",
    facilities: ["AC double blower", "Audio system", "Bagasi standar"],
    bestFor: "Keliling Malang, Batu, Bromo",
    note: "Favorit untuk sewa harian",
  },
  {
    slug: "brio-matic",
    name: "Honda Brio Matic",
    image: avanza,
    seats: "4 penumpang",
    transmission: "Matic",
    facilities: ["AC dingin", "Matic ringan", "Hemat BBM"],
    bestFor: "Pasangan, solo traveler, dalam kota",
    note: "Cocok untuk lepas kunci dalam kota",
  },
  {
    slug: "sigra",
    name: "Daihatsu Sigra",
    image: avanza,
    seats: "6 penumpang",
    transmission: "Manual / Matic",
    facilities: ["AC dingin", "Hemat BBM", "Mudah parkir"],
    bestFor: "Kebutuhan harian ekonomis",
    note: "Paket sewa paling terjangkau",
  },
];

export const rentalPackages = [
  {
    title: "Paket Harian",
    duration: "12 jam / hari",
    desc: "Ideal untuk keliling Malang, Batu, atau antar-jemput bandara.",
  },
  {
    title: "Paket 3 Hari",
    duration: "3 hari pemakaian",
    desc: "Cocok untuk wisata Malang - Bromo - Batu dengan jadwal santai.",
  },
  {
    title: "Paket 5 Hari",
    duration: "5 hari pemakaian",
    desc: "Banyak dipakai untuk ziarah Wali & keliling Jawa Timur.",
  },
  {
    title: "Paket 9 Hari",
    duration: "9 hari pemakaian",
    desc: "Perjalanan panjang Jawa - Bali, ziarah Wali 5 / Wali 9.",
  },
];
