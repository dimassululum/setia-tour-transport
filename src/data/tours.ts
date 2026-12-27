import imgBromo from "@/assets/setia-bromo-sunrise.jpg";
import imgGroup from "@/assets/setia-bromo-group.jpg";
import imgBatu from "@/assets/setia-armada-mpv-batu.jpg";
import imgPantai from "@/assets/setia-pantai-malang.jpg";

export type TourCategory = "bromo" | "batu";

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
  category?: TourCategory;
  featured?: boolean;
  priceTable?: [string, string][];
  priceDisclaimer?: string;
};

const highSeasonNote =
  "*Harga belum termasuk periode High Season (Idul Fitri, Natal & Tahun Baru).";

export const tourPackages: TourPackage[] = [
  {
    slug: "bromo-midnight",
    eyebrow: "Wisata Bromo",
    title: "Paket Wisata Bromo Midnight",
    image: imgBromo,
    imageAlt: "Pemandangan matahari terbit Gunung Bromo dan Gunung Batok di Jawa Timur",
    price: "Konsultasi WA",
    priceNote: "",
    duration: "1 Hari (±12 Jam)",
    summary: "Nikmati sunrise Gunung Bromo secara praktis tanpa perlu menginap.",
    category: "bromo",
    featured: false,
    destinations: [
      "Penanjakan / Viewpoint Sunrise",
      "Kawah Bromo & Pura Luhur Poten",
      "Pasir Berbisik",
      "Bukit Teletubbies / Savana",
    ],
    inclusions: [
      "Transportasi AC (Malang / Batu)",
      "Jeep 4x4 Bromo",
      "Driver sebagai pemandu",
      "Tiket masuk kawasan Bromo",
    ],
    details: [
      "Private trip — tidak digabung dengan peserta lain",
      "Penjemputan fleksibel di area Malang, Batu, atau Surabaya",
      "Didampingi driver lokal yang menguasai jalur wisata Bromo",
      "Beroperasi resmi di bawah PT. SAM JAYA MAKMUR (No. Izin Wisata 9120206131902)",
    ],
  },
  {
    slug: "batu-fullday",
    eyebrow: "Wisata Batu & Malang",
    title: "Paket Wisata Batu–Malang Full Day",
    image: imgBatu,
    imageAlt: "Perjalanan wisata di perbukitan dan dataran tinggi Batu Malang",
    price: "Mulai Rp 450.000",
    priceNote: "/ org",
    duration: "1 Hari (±12 Jam)",
    summary: "Wisata seharian ke ikon populer Kota Batu dan Malang tanpa menginap.",
    category: "batu",
    featured: true,
    destinations: [
      "Air Terjun Coban Rondo & Taman Labirin",
      "Wisata Petik Apel / Cafe Sawah",
      "Paralayang / Taman Langit / Omah Kayu",
      "Museum Angkut",
      "Alun-Alun Kota Batu & BNS",
    ],
    inclusions: [
      "Transportasi AC",
      "Snack & air mineral",
      "Driver sebagai pemandu",
      "Tiket objek wisata sesuai program",
    ],
    details: [
      "Private trip keluarga & rombongan tanpa digabung peserta lain",
      "Penjemputan fleksibel di Malang, Batu, maupun Surabaya",
      "Rute & jadwal dapat disesuaikan preferensi peserta",
      "Rincian estimasi biaya transparan sejak awal",
    ],
    priceTable: [
      ["1 Orang", "Rp 1.200.000 / org"],
      ["2 Orang", "Rp 700.000 / org"],
      ["3 Orang", "Rp 555.000 / org"],
      ["4 Orang", "Rp 500.000 / org"],
      ["5 Orang", "Rp 450.000 / org"],
      ["6–10 Orang", "Rp 460.000 – Rp 480.000 / org"],
    ],
    priceDisclaimer: highSeasonNote,
    itinerary: [
      ["08.00", "Penjemputan di Malang / Batu / Surabaya"],
      ["09.15 – 11.00", "Wisata Air Terjun Coban Rondo & Taman Labirin"],
      ["11.00 – 13.00", "Cafe Sawah / Wisata Petik Apel"],
      ["13.00 – 14.30", "Paralayang & Omah Kayu"],
      ["15.00 – 17.30", "Museum Angkut"],
      ["18.00 – 19.00", "Pusat Oleh-Oleh Khas Batu Malang"],
      ["19.00 – 20.30", "Batu Night Spectacular (BNS)"],
      ["21.00", "Pengantaran kembali & program selesai"],
    ],
  },
  {
    slug: "bromo-2h1m",
    eyebrow: "Wisata Bromo",
    title: "Paket Wisata Bromo–Malang 2H1M",
    image: imgBromo,
    imageAlt: "Panorama matahari terbit Gunung Bromo untuk paket 2 hari 1 malam",
    price: "Mulai Rp 1.520.000",
    priceNote: "/ org",
    duration: "2 Hari 1 Malam",
    summary: "Perpaduan wisata kota Malang–Batu dan pesona alam Gunung Bromo.",
    category: "bromo",
    featured: true,
    destinations: [
      "Kawasan Gunung Bromo (Sunrise & Kawah)",
      "Destinasi Wisata Kota Batu & Malang",
      "Pusat Oleh-Oleh Khas Malang",
    ],
    inclusions: [
      "Transportasi AC + Jeep Bromo",
      "Akomodasi 1 malam (pilihan kelas hotel)",
      "Driver sebagai pemandu",
      "Tiket masuk objek wisata",
    ],
    details: [
      "Private trip dengan jadwal nyaman untuk keluarga & pasangan",
      "Pilihan kelas hotel dapat disesuaikan anggaran rombongan",
      "Penjemputan dari Malang, Batu, atau Surabaya (Bandara/Stasiun)",
      "Estimasi biaya dan rincian program jelas sejak awal",
    ],
    priceTable: [
      ["1 Orang", "Mulai Rp 3.320.000 / org"],
      ["2 Orang", "Mulai Rp 1.890.000 / org"],
      ["3 Orang", "Mulai Rp 1.520.000 / org"],
    ],
    priceDisclaimer: highSeasonNote,
  },
  {
    slug: "batu-2h1m",
    eyebrow: "Wisata Batu & Malang",
    title: "Paket Wisata Batu–Malang 2H1M",
    image: imgBatu,
    imageAlt: "Perkebunan apel dan suasana sejuk Kota Batu Malang",
    price: "Mulai Rp 1.130.000",
    priceNote: "/ org",
    duration: "2 Hari 1 Malam",
    summary: "Liburan santai keluarga, wisata edukasi, dan kuliner khas Malang Raya.",
    category: "batu",
    featured: false,
    destinations: [
      "Wisata Alam & Taman Rekreasi Batu",
      "Wisata Petik Apel",
      "Museum Angkut & BNS",
      "Kuliner & Oleh-Oleh Malang",
    ],
    inclusions: [
      "Transportasi AC selama 2 hari",
      "Akomodasi 1 malam sesuai pilihan hotel",
      "Driver lokal berpengalaman",
      "Tiket masuk sesuai program",
    ],
    details: [
      "Private trip santai tanpa digabung dengan rombongan lain",
      "Cocok untuk liburan keluarga, pasangan, dan wisata edukasi anak",
      "Pilihan hotel dan destinasi dapat disesuaikan kebutuhan",
      "Penjemputan fleksibel di Malang, Batu, maupun Surabaya",
    ],
    priceTable: [
      ["1 Orang", "Mulai Rp 2.475.000 / org"],
      ["2 Orang", "Mulai Rp 1.430.000 / org"],
      ["3 Orang", "Mulai Rp 1.130.000 / org"],
    ],
    priceDisclaimer: highSeasonNote,
  },
  {
    slug: "bromo-3h2m",
    eyebrow: "Wisata Bromo",
    title: "Paket Wisata Bromo–Malang 3H2M",
    image: imgGroup,
    imageAlt: "Dokumentasi rombongan wisata menikmati matahari terbit di Gunung Bromo",
    price: "Konsultasi WA",
    priceNote: "",
    duration: "3 Hari 2 Malam",
    summary: "Rute lengkap favorit keluarga & rombongan kantor tanpa jadwal padat.",
    category: "bromo",
    featured: false,
    destinations: [
      "Sunrise & Kawah Gunung Bromo",
      "Jatim Park / Museum Angkut",
      "Wisata Alam Kota Batu",
      "City Tour Malang & Oleh-Oleh",
    ],
    inclusions: [
      "Transportasi AC + Jeep Bromo",
      "Akomodasi 2 malam",
      "Driver lokal sebagai pemandu",
      "Tiket objek wisata",
    ],
    details: [
      "Ritme perjalanan lebih lega untuk keluarga dan rombongan kantor",
      "Private trip dengan opsi dukungan administrasi resmi PT. SAM JAYA MAKMUR",
      "Akomodasi 2 malam dan rute wisata dapat disesuaikan kebutuhan",
      "Penjemputan di Malang, Batu, maupun Surabaya",
    ],
  },
  {
    slug: "batu-pantai-4h3m",
    eyebrow: "Wisata Batu & Malang",
    title: "Paket Wisata Batu–Malang–Pantai 4H3M",
    image: imgPantai,
    imageAlt: "Pemandangan pantai selatan Kabupaten Malang dengan air biru jernih",
    price: "Konsultasi WA",
    priceNote: "",
    duration: "4 Hari 3 Malam",
    summary: "Eksplorasi penuh dari kesejukan pegunungan hingga pantai selatan Malang.",
    category: "batu",
    featured: true,
    destinations: [
      "Wisata Kota Batu & Malang",
      "Kawasan Gunung Bromo",
      "Wisata Pantai Selatan Malang",
      "Kuliner & Belanja Oleh-Oleh",
    ],
    inclusions: [
      "Transportasi AC selama 4 hari",
      "Akomodasi 3 malam",
      "Driver & kru lokal",
      "Tiket objek wisata",
    ],
    details: [
      "Eksplorasi paling lengkap: pegunungan Batu, Bromo, hingga pantai selatan Malang",
      "Private trip fleksibel untuk keluarga besar maupun rombongan instansi",
      "Armada menyesuaikan jumlah peserta (MPV, Hiace/Elf, hingga Bus Pariwisata)",
      "Penjemputan fleksibel di Malang, Batu, atau Surabaya",
    ],
  },
  {
    slug: "batu-3h2m",
    eyebrow: "Wisata Batu & Malang",
    title: "Paket Wisata Batu–Malang 3H2M",
    image: imgBatu,
    imageAlt: "Suasana wisata alam dan perbukitan Kota Batu Malang",
    price: "Konsultasi WA",
    priceNote: "",
    duration: "3 Hari 2 Malam",
    summary: "Waktu lebih luas untuk taman rekreasi, wisata alam, dan kuliner Batu.",
    category: "batu",
    featured: false,
    destinations: [
      "Coban Rondo & Taman Labirin",
      "Jatim Park & Museum Angkut",
      "Wisata Petik Apel & Paralayang",
      "City Tour Malang",
    ],
    inclusions: [
      "Transportasi AC selama 3 hari",
      "Akomodasi 2 malam",
      "Driver lokal berpengalaman",
      "Tiket objek wisata",
    ],
    details: [
      "Cocok untuk keluarga yang ingin menikmati wahana Batu tanpa terburu-buru",
      "Private trip eksklusif — seluruh itinerary bisa disesuaikan",
      "Pilihan hotel di Batu atau Kota Malang sesuai kebutuhan",
      "Penjemputan dari Bandara, Stasiun, maupun hotel di Malang/Surabaya",
    ],
  },
  {
    slug: "bromo-4h3m",
    eyebrow: "Wisata Bromo",
    title: "Paket Wisata Bromo–Malang 4H3M",
    image: imgBromo,
    imageAlt: "Pemandangan kaldera Gunung Bromo saat pagi hari",
    price: "Konsultasi WA",
    priceNote: "",
    duration: "4 Hari 3 Malam",
    summary: "Perjalanan lengkap Bromo, Malang, dan Batu dengan ritme lebih santai.",
    category: "bromo",
    featured: false,
    destinations: [
      "Gunung Bromo (Penanjakan, Kawah, Savana)",
      "Wisata Lengkap Kota Batu",
      "City Tour & Kuliner Kota Malang",
    ],
    inclusions: [
      "Transportasi AC + Jeep Bromo",
      "Akomodasi 3 malam",
      "Driver lokal berpengalaman",
      "Tiket objek wisata",
    ],
    details: [
      "Durasi ideal untuk menikmati Bromo, Batu, dan Malang dengan tempo santai",
      "Private trip dengan opsi penawaran resmi untuk rombongan korporat/dinas",
      "Bebas atur jam istirahat, kuliner, dan pilihan kelas akomodasi",
      "Penjemputan fleksibel di Malang, Batu, atau Surabaya",
    ],
  },
];

export function getTourPackage(slug: string) {
  return tourPackages.find((tour) => tour.slug === slug);
}
