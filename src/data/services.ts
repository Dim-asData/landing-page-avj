export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
  highlights: string[];
};

export const services: Service[] = [
  {
    id: "tourist",
    icon: "✈️",
    title: "Visa Wisata",
    description:
      "Liburan tanpa ribet — kami urus aplikasi visa turis ke negara tujuan Anda dari awal sampai paspor di tangan.",
    highlights: ["Dokumen lengkap", "Pendamping wawancara", "Update real-time"],
  },
  {
    id: "business",
    icon: "💼",
    title: "Visa Bisnis",
    description:
      "Untuk meeting, konferensi, atau ekspansi bisnis. Kami bantu siapkan invitation letter dan dokumen pendukung.",
    highlights: ["Surat undangan", "Verifikasi perusahaan", "Multi-entry"],
  },
  {
    id: "work",
    icon: "🛠️",
    title: "Visa Kerja",
    description:
      "Mulai karir di luar negeri dengan bantuan persiapan dokumen kerja, kontrak, dan persyaratan imigrasi.",
    highlights: ["Sponsorship check", "Legalisasi dokumen", "Konsultasi karir"],
  },
  {
    id: "student",
    icon: "🎓",
    title: "Visa Pelajar",
    description:
      "Wujudkan studi di luar negeri — kami bantu siapkan student visa lengkap dengan surat sponsor dan keuangan.",
    highlights: ["Letter of Acceptance", "Bukti finansial", "Persiapan wawancara"],
  },
  {
    id: "family",
    icon: "👨‍👩‍👧",
    title: "Visa Kunjungan Keluarga",
    description:
      "Mengunjungi keluarga di luar negeri? Kami siapkan dokumen sponsor dan bukti hubungan kekerabatan.",
    highlights: ["Letter of sponsor", "Bukti hubungan", "Tiket & itinerary"],
  },
  {
    id: "transit",
    icon: "🔄",
    title: "Visa Transit",
    description:
      "Butuh visa transit untuk perjalanan yang melewati negara tertentu? Proses cepat untuk perjalanan Anda.",
    highlights: ["Proses cepat", "Konsultasi rute", "Dokumen minimal"],
  },
];
