import heroBromo from "@/assets/hero-bromo-hiace.jpg";
import hiace from "@/assets/fleet-hiace.jpg";
import innova from "@/assets/fleet-innova.jpg";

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
    slug: "5-tips-persiapan-naik-jeep-ke-bromo",
    title: "5 Tips Persiapan Naik Jeep ke Bromo Biar Nggak Kedinginan",
    description:
      "Panduan praktis sebelum naik Jeep Bromo dari Malang: pakaian, jam berangkat, dan barang wajib bawa.",
    image: heroBromo,
    imageAlt: "Armada ABM Trans menuju kawasan Bromo saat sunrise",
    date: "2026-06-12",
    readingTime: "4 menit",
    category: "Tips Wisata",
    body: `Suhu di kawasan Bromo saat sunrise bisa turun sampai 5 derajat Celcius. Persiapan kecil membuat perjalanan jauh lebih nyaman.

## 1. Pakai jaket berlapis
Kombinasi kaos, hoodie, dan jaket windproof lebih efektif daripada satu jaket tebal. Tambahkan sarung tangan, kupluk, dan buff penutup leher.

## 2. Berangkat dari Malang sekitar tengah malam
Untuk mengejar sunrise di Penanjakan atau Bukit Kingkong, keberangkatan ideal dari Kota Malang adalah pukul 23.30 - 00.30 WIB.

## 3. Gunakan sepatu, bukan sandal
Jalur menuju kawah dan area Pasir Berbisik berdebu dan berbatu. Sepatu tertutup melindungi kaki dari pasir vulkanik.

## 4. Bawa barang wajib ini
- Masker (pasir vulkanik cukup pekat)
- Powerbank, suhu dingin membuat baterai cepat drop
- Uang tunai untuk sewa kuda atau jajan di warung
- Obat pribadi dan lip balm

## 5. Pastikan armada dan Jeep sudah dipesan
Saat musim liburan, Jeep di Bromo cepat penuh. Paket Open Trip ABM Trans sudah termasuk transportasi dari Malang, Jeep, tiket masuk, tour guide, dan dokumentasi, sehingga Anda tinggal siapkan diri.`,
  },
  {
    slug: "jadwal-penerbangan-juanda-dan-pilihan-travelnya",
    title: "Jadwal Penerbangan Juanda & Cara Memilih Travel Malang - Juanda",
    description:
      "Cara menghitung jam berangkat travel dari Malang ke Bandara Juanda supaya tidak ketinggalan pesawat.",
    image: hiace,
    imageAlt: "Toyota Hiace ABM Trans untuk travel Malang Juanda",
    date: "2026-05-28",
    readingTime: "5 menit",
    category: "Travel Reguler",
    body: `Perjalanan Malang ke Bandara Juanda Surabaya normalnya 2,5 - 3,5 jam tergantung kondisi lalu lintas Porong dan tol.

## Hitung mundur 4 jam dari jadwal boarding
Untuk penerbangan domestik pagi, pilih jadwal travel yang berangkat minimal 4 jam sebelum boarding. Untuk penerbangan internasional, tambahkan 1 jam lagi.

## Pilih travel door to door
Layanan door to door menjemput langsung dari rumah atau hotel Anda sehingga tidak perlu ke pool. Ini menghemat waktu dan biaya taksi tambahan.

## Perhatikan armada dan jumlah kursi
Armada tahun muda dengan reclining seat membuat perjalanan malam lebih nyaman. Pastikan juga bagasi cukup untuk koper besar.

## Pastikan kepastian keberangkatan
Beberapa operator membatalkan perjalanan bila kursi kurang. ABM Trans menerapkan prinsip pasti berangkat, sehingga jadwal yang sudah dikonfirmasi tetap jalan.`,
  },
  {
    slug: "itinerary-2-hari-malang-batu-bromo",
    title: "Itinerary 2 Hari Malang - Batu - Bromo untuk Keluarga",
    description:
      "Contoh rencana perjalanan dua hari di Malang, Batu, dan Bromo dengan sewa mobil plus driver.",
    image: innova,
    imageAlt: "Toyota Innova Reborn ABM Trans untuk wisata keluarga",
    date: "2026-04-19",
    readingTime: "6 menit",
    category: "Paket Wisata",
    body: `Dua hari cukup untuk merasakan highlight Malang Raya bila rutenya disusun rapi.

## Hari 1: Kota Malang & Batu
- 08.00 Penjemputan di hotel atau stasiun
- 09.30 Kampung Warna Warni Jodipan
- 12.00 Makan siang kuliner khas Malang
- 14.00 Museum Angkut atau Jatim Park
- 19.00 Kembali ke penginapan, istirahat awal

## Hari 2: Sunrise Bromo
- 00.30 Berangkat menuju Bromo
- 03.30 Transfer ke Jeep
- 04.30 Sunrise Point Penanjakan
- 06.00 Weddoren, Pasir Berbisik, Savana
- 08.00 Kawah Bromo
- 12.00 Perjalanan kembali ke Malang

## Armada yang disarankan
Keluarga 4 - 6 orang nyaman dengan Innova Reborn. Rombongan di atas 10 orang lebih hemat memakai Hiace Premio dengan driver dan BBM.`,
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
