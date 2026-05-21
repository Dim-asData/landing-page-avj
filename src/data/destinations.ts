export type Destination = {
  name: string;
  flag: string;
  popular?: boolean;
};

export type DestinationRegion = {
  region: string;
  description: string;
  countries: Destination[];
};

export const destinations: DestinationRegion[] = [
  {
    region: "Asia",
    description: "Destinasi favorit untuk liburan, bisnis, dan studi di kawasan Asia.",
    countries: [
      { name: "Jepang", flag: "🇯🇵", popular: true },
      { name: "Korea Selatan", flag: "🇰🇷", popular: true },
      { name: "China", flag: "🇨🇳" },
      { name: "Taiwan", flag: "🇹🇼" },
      { name: "India", flag: "🇮🇳" },
      { name: "Hong Kong", flag: "🇭🇰" },
      { name: "Arab Saudi", flag: "🇸🇦" },
      { name: "Uni Emirat Arab", flag: "🇦🇪" },
    ],
  },
  {
    region: "Eropa",
    description: "Visa Schengen dan negara Eropa lainnya untuk liburan dan bisnis.",
    countries: [
      { name: "Schengen", flag: "🇪🇺", popular: true },
      { name: "Inggris", flag: "🇬🇧", popular: true },
      { name: "Jerman", flag: "🇩🇪" },
      { name: "Prancis", flag: "🇫🇷" },
      { name: "Italia", flag: "🇮🇹" },
      { name: "Belanda", flag: "🇳🇱" },
      { name: "Spanyol", flag: "🇪🇸" },
      { name: "Swiss", flag: "🇨🇭" },
    ],
  },
  {
    region: "Amerika & Oseania",
    description: "Untuk perjalanan jauh ke benua Amerika dan Pasifik.",
    countries: [
      { name: "Amerika Serikat", flag: "🇺🇸", popular: true },
      { name: "Kanada", flag: "🇨🇦" },
      { name: "Australia", flag: "🇦🇺", popular: true },
      { name: "Selandia Baru", flag: "🇳🇿" },
    ],
  },
];
