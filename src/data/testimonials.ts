export type Testimonial = {
  name: string;
  destination: string;
  visa: string;
  text: string;
  rating: number;
};

// PLACEHOLDER — akan diisi klien dengan testimoni asli
export const testimonials: Testimonial[] = [
  {
    name: "[Nama Klien 1]",
    destination: "Jepang",
    visa: "Visa Wisata",
    text:
      "[Testimoni akan diisi oleh klien — sertakan pengalaman positif tentang proses, kecepatan, dan pelayanan tim AgentVisaJakarta.]",
    rating: 5,
  },
  {
    name: "[Nama Klien 2]",
    destination: "Schengen",
    visa: "Visa Bisnis",
    text:
      "[Testimoni akan diisi — fokus pada bagaimana tim membantu menavigasi persyaratan dokumen yang kompleks.]",
    rating: 5,
  },
  {
    name: "[Nama Klien 3]",
    destination: "Korea Selatan",
    visa: "Visa Pelajar",
    text:
      "[Testimoni akan diisi — cerita tentang dukungan untuk persiapan dokumen studi dan wawancara.]",
    rating: 5,
  },
  {
    name: "[Nama Klien 4]",
    destination: "Australia",
    visa: "Visa Kerja",
    text:
      "[Testimoni akan diisi — pengalaman proses visa kerja dari awal sampai akhir.]",
    rating: 5,
  },
];
