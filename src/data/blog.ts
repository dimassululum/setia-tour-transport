import imgBromo from "@/assets/setia-bromo-sunrise.jpg";
import imgBatu from "@/assets/setia-armada-mpv-batu.jpg";
import imgBus from "@/assets/setia-armada-bus.jpg";

export type Post = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  date: string;
  readingTime: string;
  category: string;
  /** Konten statis sederhana: paragraf, heading (##), dan list (-). */
  body: string;
};

export const posts: Post[] = [
  {
    slug: "5-tips-persiapan-sunrise-gunung-bromo",
    title: "5 Tips Persiapan Private Trip Sunrise Gunung Bromo Biar Nyaman",
    description:
      "Panduan praktis sebelum berangkat ke Bromo dari Malang atau Batu: pakaian hangat, jam berangkat, dan perlengkapan wajib.",
    image: imgBromo,
    imageAlt: "Pemandangan matahari terbit Gunung Bromo dan Gunung Batok di Jawa Timur",
    date: "2026-06-12",
    readingTime: "4 menit",
    category: "Tips Wisata",
    body: `Suhu di kawasan Penanjakan dan kawah Gunung Bromo saat dini hari bisa turun hingga 5 derajat Celcius. Persiapan sederhana sejak dari Malang membuat pengalaman sunrise jauh lebih nyaman.

## 1. Gunakan pakaian hangat berlapis
Kombinasi kaos dalam, sweater atau fleece, dan jaket windproof lebih efektif menahan angin pegunungan daripada satu jaket tebal saja. Lengkapi dengan sarung tangan, kupluk, serta syal atau buff.

## 2. Pilih waktu keberangkatan yang pas
Untuk mengejar golden sunrise di Penanjakan atau viewpoint favorit, keberangkatan ideal dari Kota Malang atau Batu adalah sekitar pukul 23.30 – 00.30 WIB agar tiba di area transit Jeep tanpa terburu-buru.

## 3. Gunakan sepatu tertutup yang nyaman
Jalur menuju Kawah Bromo, Pura Luhur Poten, dan Pasir Berbisik berpasir serta berdebu. Sepatu kets atau trekking ringan menjaga kaki tetap hangat dan aman melangkah.

## 4. Siapkan perlengkapan pribadi berikut
- Masker atau buff untuk melindungi pernapasan dari debu vulkanik
- Powerbank karena suhu dingin membuat baterai ponsel lebih cepat berkurang
- Uang tunai secukupnya untuk sewa kuda atau minuman hangat di warung lokal
- Obat-obatan pribadi, kacamata hitam, dan pelembap bibir

## 5. Gunakan paket private trip yang tertata rapi
Bersama Setia Tour & Transport (PT. SAM JAYA MAKMUR), kebutuhan transportasi AC dari Malang/Batu, Jeep 4x4 Bromo, tiket masuk kawasan, hingga driver lokal sebagai pemandu sudah kami siapkan agar rombongan Anda tinggal menikmati perjalanan.`,
  },
  {
    slug: "panduan-itinerary-batu-malang-keluarga",
    title: "Panduan Itinerary Wisata Batu–Malang Full Day & 2H1M untuk Keluarga",
    description:
      "Contoh susunan rute wisata alam, petik apel, Museum Angkut, hingga BNS yang nyaman tanpa jadwal terlalu padat.",
    image: imgBatu,
    imageAlt: "Perjalanan wisata keluarga di perbukitan dan dataran tinggi Batu Malang",
    date: "2026-05-24",
    readingTime: "5 menit",
    category: "Paket Wisata",
    body: `Kota Batu dan Malang punya ragam destinasi yang berdekatan, mulai dari air terjun, wisata edukasi, hingga kuliner malam. Menyusun urutan rute searah adalah kunci agar waktu tidak habis di jalan.

## Rute 1 Hari (Batu–Malang Full Day)
- 08.00 Penjemputan di hotel, stasiun, atau bandara area Malang, Batu, maupun Surabaya
- 09.15 – 11.00 Air Terjun Coban Rondo & Taman Labirin
- 11.00 – 13.00 Cafe Sawah atau Wisata Petik Apel khas Batu
- 13.00 – 14.30 Paralayang, Taman Langit, & Omah Kayu
- 15.00 – 17.30 Museum Angkut
- 18.00 – 19.00 Pusat Oleh-Oleh Khas Batu Malang
- 19.00 – 20.30 Batu Night Spectacular (BNS)

## Kapan sebaiknya memilih paket 2H1M atau 3H2M?
Bila bepergian bersama anak kecil, orang tua, atau ingin menggabungkan Kota Batu dengan sunrise Gunung Bromo, durasi 2 Hari 1 Malam atau 3 Hari 2 Malam jauh lebih santai karena ada waktu istirahat hotel yang cukup.

## Rute fleksibel sesuai kebutuhan rombongan
Seluruh paket wisata Setia Tour & Transport bersifat private trip sehingga tidak digabung dengan peserta lain. Anda bebas berkonsultasi mengenai pilihan hotel, kuliner, maupun penyesuaian destinasi sebelum berangkat.`,
  },
  {
    slug: "cara-memilih-armada-wisata-malang-corporate",
    title: "Cara Memilih Armada Wisata di Malang: MPV, Hiace/Elf, atau Bus Pariwisata",
    description:
      "Panduan menentukan jenis kendaraan paling pas untuk liburan keluarga, kunjungan dinas, gathering perusahaan, hingga study tour.",
    image: imgBus,
    imageAlt: "Bus pariwisata modern Setia Tour & Transport di Batu Malang",
    date: "2026-04-18",
    readingTime: "5 menit",
    category: "Panduan Armada",
    body: `Memilih kapasitas kendaraan yang tepat membuat perjalanan wisata di jalur perbukitan Batu, Malang, hingga akses Bromo jauh lebih nyaman dan efisien secara biaya.

## 1. Mobil Keluarga / MPV (2–6 Penumpang)
Pilihan paling lincah untuk private trip keluarga, pasangan, perjalanan bisnis, maupun antar-jemput bandara dan stasiun. Akses parkir ke kafe, hotel, dan objek wisata kota lebih mudah dan fleksibel.

## 2. Minibus Hiace / Elf (Rombongan Kecil–Menengah)
Cocok untuk keluarga besar, komunitas, atau tim divisi kantor. Kabin yang lega dengan AC merata membuat seluruh rombongan tetap bisa duduk bersama dalam satu kendaraan selama perjalanan.

## 3. Bus Pariwisata Medium & Big Bus (Rombongan Besar)
Andalan untuk corporate gathering, kunjungan dinas pemerintahan, dan study tour sekolah atau kampus. Pastikan penyedia armada memiliki legalitas badan hukum jelas serta kru yang berpengalaman di jalur wisata Jawa Timur.

## Pastikan sudah termasuk sopir & kru berpengalaman
Di Setia Tour & Transport (PT. SAM JAYA MAKMUR, No. Izin Wisata 9120206131902), seluruh unit dirawat rutin dan selalu didampingi sopir lokal serta kru berpengalaman, lengkap dengan dukungan penawaran resmi untuk kebutuhan instansi maupun perusahaan.`,
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
