export const siteConfig = {
  name: "AgentVisaJakarta",
  tagline: "Spesialis Pengurusan Visa Jakarta",
  description:
    "Jasa pengurusan visa terpercaya di Jakarta. Konsultasi gratis, proses cepat, dan tingkat keberhasilan tinggi untuk visa wisata, kerja, bisnis, dan studi ke Asia & Eropa.",
  phone: "628XXXXXXXXXX",
  phoneDisplay: "+62 8XX-XXXX-XXXX",
  whatsappMessage: "Halo, saya ingin konsultasi pengurusan visa",
  email: "info@agentvisajakarta.com",
  instagram: "@agentvisajakarta",
  instagramUrl: "https://instagram.com/agentvisajakarta",
  address: "Jakarta, Indonesia",
  url: "https://agentvisajakarta.com",
} as const;

export const waLink = `https://wa.me/${siteConfig.phone}?text=${encodeURIComponent(
  siteConfig.whatsappMessage
)}`;

export const buildWaLink = (customMessage?: string) =>
  `https://wa.me/${siteConfig.phone}?text=${encodeURIComponent(
    customMessage ?? siteConfig.whatsappMessage
  )}`;

export const navLinks = [
  { label: "Layanan", href: "#services" },
  { label: "Destinasi", href: "#destinations" },
  { label: "Keunggulan", href: "#why-us" },
  { label: "Proses", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
] as const;

export const trustStats = [
  { value: "10+", label: "Tahun Pengalaman" },
  { value: "5.000+", label: "Visa Berhasil" },
  { value: "30+", label: "Negara Dilayani" },
  { value: "98%", label: "Tingkat Keberhasilan" },
] as const;
