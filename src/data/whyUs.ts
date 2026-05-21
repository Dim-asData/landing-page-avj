export type Advantage = {
  icon: string;
  title: string;
  description: string;
};

export const advantages: Advantage[] = [
  {
    icon: "🎯",
    title: "Tingkat Keberhasilan 98%",
    description:
      "Persiapan dokumen yang teliti dan strategi aplikasi yang disesuaikan per kedutaan membuat visa klien kami hampir selalu disetujui.",
  },
  {
    icon: "⚡",
    title: "Proses Cepat & Efisien",
    description:
      "Sistem kerja yang sudah teruji untuk minim revisi. Estimasi waktu jelas sejak awal, tanpa drama menjelang keberangkatan.",
  },
  {
    icon: "🤝",
    title: "Pendampingan Personal",
    description:
      "Satu konsultan per klien — bukan call center. Komunikasi langsung via WhatsApp, update proses real-time.",
  },
  {
    icon: "🔍",
    title: "Transparan & Tanpa Kejutan",
    description:
      "Biaya jelas di depan, tidak ada biaya tambahan tersembunyi. Risiko penolakan kami sampaikan jujur sejak awal.",
  },
];

export type Step = {
  step: string;
  title: string;
  description: string;
  icon: string;
};

export const steps: Step[] = [
  {
    step: "01",
    title: "Konsultasi Gratis",
    description:
      "Hubungi kami via WhatsApp. Ceritakan rencana perjalanan dan negara tujuan — kami beri rekomendasi jenis visa & estimasi biaya.",
    icon: "💬",
  },
  {
    step: "02",
    title: "Siapkan Dokumen",
    description:
      "Kami beri checklist dokumen lengkap. Tim akan bantu review, terjemahan, dan legalisasi bila perlu — semua tinggal Anda kirim ke kami.",
    icon: "📋",
  },
  {
    step: "03",
    title: "Visa di Tangan",
    description:
      "Kami submit aplikasi, dampingi wawancara/biometrik, dan kirim paspor ber-visa langsung ke alamat Anda. Anda tinggal packing.",
    icon: "✈️",
  },
];
