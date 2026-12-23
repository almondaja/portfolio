// Produk yang bisa dijual — sumber konten toko.
// Konten external: saat folder isi sudah disediakan, import di sini diganti
// (contoh: `import { products as externalProducts } from "../../<folder>/produk";`)
// dan array di bawah diisi dari situ. Struktur Product di bawah adalah kontraknya.

import { personalInfo } from "./portfolio";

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

// Email pembelian — ambil dari identitas situs, satu sumber.
export const purchaseEmail = personalInfo.email;

export function buyMailto(product: Product): string {
  const subject = `Beli ${product.name}`;
  const body = `Halo, aku mau beli ${product.name}${product.price ? ` (${product.price})` : ""}. Tolong kirim instruksi pembayarannya.`;
  return `mailto:${purchaseEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const products: Product[] = [
  {
    id: "launchpad",
    name: "LaunchPad",
    description:
      "20 komponen landing page siap copy-paste untuk Next.js. Tujuh keluarga section (hero, pricing, feature, testimonial, FAQ, CTA, footer), design system dengan token light/dark, dan dokumentasi lengkap.",
    category: "Template",
    price: "$29",
    badge: "Baru",
  },
];

export const productAccents = [
  { id: "violet", label: "Violet", color: "#8155F7" },
  { id: "blue", label: "Biru", color: "#559FEF" },
  { id: "green", label: "Hijau", color: "#2FBF71" },
  { id: "amber", label: "Amber", color: "#F5A623" },
  { id: "rose", label: "Rose", color: "#F45B8A" },
] as const;

export type ProductAccentId = (typeof productAccents)[number]["id"];
