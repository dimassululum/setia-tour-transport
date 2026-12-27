export const site = {
  name: "Setia Tour & Transport",
  shortTitle: "Setia Tour & Transport Malang",
  legalEntity: "PT. SAM JAYA MAKMUR",
  licenseNumber: "9120206131902",
  experience: "5+ Tahun Melayani",
  tagline: "Teman Setia Perjalanan Wisata Anda",
  contactPerson: "Ronal Setiawan",
  /** Nomor WhatsApp resmi terpusat (format internasional tanpa tanda +). */
  whatsappNumber: "6281803872387",
  whatsappDisplay: "0818-0387-2387",
  phoneSecondary: "0821-4320-6437",
  officePhone: "0341-5032106",
  address: "Jalan Melati III No. 2, Sengkaling, Kab. Malang, Jawa Timur",
  addressShort: "Jl. Melati III No. 2, Sengkaling, Malang",
  addressDistrict: "Sengkaling, Kab. Malang",
  instagram: "https://instagram.com/setiatransport",
  instagramHandle: "@setiatransport",
  operational: "Konsultasi setiap hari via WhatsApp & telepon kantor",
  clients: [
    "PT. Pertamina",
    "PT. Indofood",
    "PT. Telkom",
    "Kemendag RI",
    "Home Credit Indonesia",
    "PT. Superindo",
    "RSUD Dr. Moewardi",
    "Dinas PUPR Subang",
    "Dinas BPTPN Jabar",
    "SMA 81 Jakarta",
    "Sekolah Penabur",
    "ITN Malang",
    "LC Damansara KL",
  ],
  bookingSteps: [
    {
      step: "01",
      title: "Pilih Paket",
      desc: "Telusuri paket wisata atau armada sesuai rencana Anda.",
    },
    {
      step: "02",
      title: "Konsultasi Gratis",
      desc: "Sampaikan tanggal, jumlah peserta, dan preferensi rute.",
    },
    {
      step: "03",
      title: "Terima Penawaran",
      desc: "Dapatkan itinerary dan estimasi harga transparan.",
    },
    {
      step: "04",
      title: "Konfirmasi Jadwal",
      desc: "Kunci jadwal perjalanan dan unit armada pilihan Anda.",
    },
    {
      step: "05",
      title: "Berangkat & Nikmati",
      desc: "Tinggal berangkat dan nikmati perjalanan seru Anda.",
    },
  ],
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  window.open(waLink(message), "_blank", "noopener,noreferrer");
}
