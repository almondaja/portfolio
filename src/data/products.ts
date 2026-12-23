// Produk yang bisa dijual — sumber konten toko.
// Konten external: saat folder isi sudah disediakan, import di sini diganti
// (contoh: `import { products as externalProducts } from "../../<folder>/produk";`)
// dan array di bawah diisi dari situ. Struktur Product di bawah adalah kontraknya.

export type Product = {
  id: string;
  name: string;
  description: string;
  category: string;
  price?: string; // opsional; tampil kalau showPrices true
  image?: string; // path ke /public, misal "/images/produk/foo.png"
  badge?: string; // misal "Best seller", "Baru"
  soldOut?: boolean;
};

// Tema & tampilan toko (bisa disesuaikan di page /produk via switcher).
export type ProductsConfig = {
  title: string;
  subtitle: string;
  note: string;
};

export const productsConfig: ProductsConfig = {
  title: "Produk",
  subtitle: "Hal-hal yang kubuat dan bisa kamu miliki.",
  note: "Produk segera hadir.",
};

export const products: Product[] = [];

export const productAccents = [
  { id: "violet", label: "Violet", color: "#8155F7" },
  { id: "blue", label: "Biru", color: "#559FEF" },
  { id: "green", label: "Hijau", color: "#2FBF71" },
  { id: "amber", label: "Amber", color: "#F5A623" },
  { id: "rose", label: "Rose", color: "#F45B8A" },
] as const;

export type ProductAccentId = (typeof productAccents)[number]["id"];
