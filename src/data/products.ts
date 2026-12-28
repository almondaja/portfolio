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
  highlights?: string[]; // poin fitur di kartu produk
  demo?: string; // URL live demo eksternal
  github?: string; // URL repo GitHub
  video?: {
    src: string; // path ke /public, misal "/videos/foo-demo.mp4"
    poster?: string; // opsional; fallback ke image
    duration?: string; // label durasi, misal "0:25"
    label?: string; // label tombol/modal, default "Video demo"
    aspect?: "landscape" | "portrait"; // rasio video, default landscape (16:9)
  };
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
    id: "extkit",
    name: "ExtKit",
    description:
      "Starter kit Chrome Extension + SaaS untuk menjual ekstensi berbayar tanpa membangun ulang backend-nya. Sudah termasuk extension Manifest V3 contoh (Page Notes), auth email/password tanpa vendor, billing demo/Stripe/Polar, lisensi dengan batas perangkat, dan dashboard pelanggan. Source code disertakan untuk kamu bangun ulang sesuai idemu.",
    highlights: [
      "Extension Manifest V3 siap muat: popup, active-tab scripting, local storage",
      "Auth sendiri: scrypt hash + session cookie httpOnly, tanpa vendor auth",
      "Billing satu env var: demo lokal, Stripe Checkout, atau Polar",
      "Lisensi + device binding: Free 1 perangkat & 3 catatan, Pro 3 perangkat & unlimited",
      "Dashboard pelanggan: plan, copy/rotate kunci, daftar perangkat",
      "Next.js 16 + SQLite (node:sqlite) — tanpa database eksternal",
    ],
    image: "/images/produk/extkit-cover.png",
    video: {
      src: "/videos/extkit-demo.mp4",
      poster: "/images/produk/extkit-video-poster.jpg",
      duration: "0:25",
    },
    category: "Starter Kit",
    price: "$69",
    badge: "Baru",
  },
  {
    id: "launchpad",
    name: "LaunchPad",
    description:
      "Kit landing page siap copy-paste untuk Next.js: 20 komponen section TypeScript dari 7 keluarga (hero, pricing, feature, testimonial, FAQ, CTA, footer). Semua komponen memakai token warna CSS light/dark, server-rendered secara default, dan bisa di-rebrand hanya dengan remap token --lp-*. Dilengkapi DESIGN.md, preview site 9 route, dan lisensi MIT.",
    highlights: [
      "20 section × 7 keluarga — 3 hero, 3 pricing, 3 feature, 3 testimonial, 2 FAQ, 3 CTA, 3 footer",
      "Token light/dark otomatis via CSS variables — remap sekali, 20 komponen ikut berubah",
      "Hanya 3 client component (PricingWithToggle, FaqAccordion, FooterNewsletter); sisanya server-rendered",
      "Preview site lengkap: / , /sections , dan 7 route per-keluarga",
      "Next.js 16, React 19, TypeScript, Tailwind CSS 4, lucide-react — tanpa UI kit eksternal",
    ],
    image: "/images/produk/launchpad-cover.png",
    video: {
      src: "/videos/launchpad-promo.mp4",
      poster: "/images/produk/launchpad-video-poster.jpg",
      duration: "0:10",
      label: "Video iklan",
      aspect: "portrait",
    },
    demo: "https://launchpad-v1-two.vercel.app",
    github: "https://github.com/almondaja/launchpad",
    category: "Template",
    price: "$29",
    badge: "Baru",
  },
  {
    id: "brokerlens",
    name: "BrokerLens",
    description:
      "Simulator broker MQTT yang berjalan 100% di browser — tanpa install, tanpa server. Cocok untuk belajar IoT, mengajar konsep pub/sub, atau mendemokan ketahanan sistem ke klien. Dilengkapi tur panduan 60 detik, mode Dasar/Ahli, dan skenario nyata satu klik.",
    highlights: [
      "Simulasi MQTT lengkap: QoS 0/1/2, retained messages, LWT, wildcard topic",
      "Panduan interaktif 60 detik — orang awam langsung paham",
      "Mode Dasar vs Ahli: jargon diterjemahkan jadi bahasa manusia",
      "Skenario nyata satu klik: rumah pintar, internet putus, device mati, broker restart",
      "Injeksi gangguan: packet loss, latency, broker down, disconnect perangkat",
      "100% di browser (Web Worker) — privasi aman, tanpa server",
    ],
    image: "/images/produk/brokerlens-cover.svg",
    demo: "https://brokerlens-sage.vercel.app",
    github: "https://github.com/almondaja/brokerlens",
    category: "Tools",
    badge: "Baru",
  },
  {
    id: "bookingdp",
    name: "BookingDP",
    description:
      "Aplikasi web booking lapangan futsal dengan pembayaran DP online — dari pelanggan pilih lapangan, tanggal, dan jam sampai bayar via Midtrans Snap. Dilengkapi dashboard admin untuk mengelola lapangan, harga per jam, jam buka, persentase DP, booking manual, dan konfirmasi pelunasan.",
    highlights: [
      "Pelanggan booking tanpa login: pilih jadwal real-time, isi nama & WhatsApp, bayar DP via Midtrans Snap",
      "Anti booking ganda di level database — partial unique index, slot ditahan 15 menit lalu dilepas otomatis",
      "Status pembayaran hanya berubah lewat webhook Midtrans terverifikasi (idempotent)",
      "Dashboard admin: kalender harian/mingguan, harga per jam, booking manual, batalkan, tandai lunas",
      "Backend Go (chi + pgx) + PostgreSQL, frontend React + Vite + Tailwind mobile-first",
      "Harga & nominal DP dihitung di server; zona waktu Asia/Jakarta, uang Rupiah",
    ],
    image: "/images/produk/bookingdp-cover.svg",
    demo: "https://frontend-omega-rouge-44.vercel.app",
    github: "https://github.com/almondaja/bookingdp",
    category: "Aplikasi Web",
    badge: "Baru",
  },
  {
    id: "slotkit",
    name: "SlotKit",
    description:
      "Template booking slot online + pembayaran DP untuk bisnis berbasis jadwal per jam — lapangan futsal, badminton, studio musik, salon, sampai rental PlayStation — tanpa mengubah kode. Pelanggan memilih unit, tanggal, dan jam lalu bayar DP via Midtrans Snap; pemilik memantau jadwal dan pembayaran dari dashboard admin. Sudah termasuk 5 preset data demo, runner migrasi, dan lisensi komersial.",
    highlights: [
      "Satu basis kode untuk banyak bisnis: preset futsal, badminton, studio, salon, rental — label unit, tema, tagline, dan harga diatur dari pengaturan",
      "Pelanggan booking tanpa login: pilih unit, tanggal, jam; isi nama & WhatsApp; bayar DP via Midtrans Snap",
      "Anti booking ganda di level database — partial unique index, slot ditahan 15 menit lalu dilepas otomatis",
      "Status pembayaran hanya berubah lewat webhook Midtrans terverifikasi (idempotent), plus cek status manual",
      "Dashboard admin: kalender harian/mingguan, ringkasan DP masuk, kelola unit, booking manual, tandai lunas",
      "Backend Go (chi + pgx) + PostgreSQL, frontend React + Vite + Tailwind mobile-first; warna brand & label unit dinamis",
    ],
    image: "/images/produk/slotkit-cover.svg",
    video: {
      src: "/videos/slotkit-promo.mp4",
      poster: "/images/produk/slotkit-video-poster.jpg",
      duration: "0:50",
      label: "Video promosi",
      aspect: "landscape",
    },
    demo: "https://slotkit-demo.vercel.app",
    github: "https://github.com/almondaja/slotkit",
    category: "Template",
    price: "Rp499rb",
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
