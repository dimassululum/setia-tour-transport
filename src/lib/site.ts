export const site = {
  name: "ABM Trans",
  tagline: "Travel, Sewa Mobil & Paket Wisata Malang",
  /** Nomor WhatsApp Admin terpusat (format internasional tanpa tanda +). */
  whatsappNumber: "6281234567890",
  whatsappDisplay: "+62 812-3456-7890",
  email: "abmtrans.malang@gmail.com",
  address: "Jl. Raya Malang, Kota Malang, Jawa Timur",
  instagram: "https://instagram.com/abm_trans_",
  instagramHandle: "@abm_trans_",
  tiktok: "https://www.tiktok.com/@abm_trans_",
  operational: "Setiap hari, 24 jam (admin siaga 07.00 - 22.00 WIB)",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  window.open(waLink(message), "_blank", "noopener,noreferrer");
}
