# Progres Portfolio

Tanggal: 23 Desember 2026  
Branch: `main`  
Environment: Node `v24.21.0`, npm `11.19.0`

## Status

- Deployed di Vercel: https://website-audrey-raymond.vercel.app
- Repo publik: https://github.com/almondaja/portfolio
- Branch `main`, working tree bersih.

## Riwayat

- [x] Hapus karakter Bit dari web portfolio (`src/components/bit/`, `BitProvider`, `BitSlot`, field data khusus Bit).
- [x] Fix build: `lucide-react` v1.94 tidak mengekspor `Github`/`Linkedin` → pakai `GitBranch`/`Link`; escape apostrof di Hero.
- [x] Verifikasi: `npm run lint`, `npx tsc --noEmit`, `npm run build` lolos; smoke test server production lolos.
- [x] Deploy Vercel + push ke GitHub.
- [x] README lengkap, guard reduced-motion/touch di `CustomCursor`, badge Coursework di kartu project, smoke test data (`npm run test`).

## Audit bug (24 Desember 2026)

- [x] Navbar: active state sekarang ikut halaman (`usePathname`) — `/produk` menandai "Produk", halaman detail tidak menandai item beranda.
- [x] Navbar: highlight section memakai posisi scroll (`useActiveSection`), bukan IntersectionObserver; tahan scroll cepat, hash jump, dan bagian bawah halaman.
- [x] Navbar: latar muncul saat halaman di-scroll; menu mobile menutup saat Escape, klik logo, route berubah, dan layar melebar; `aria-controls` hanya saat menu terbuka.
- [x] `CircuitRail` memakai hook aktif yang sama dengan navbar.
- [x] Footer `#home` menjadi `/#home` agar kembali ke beranda dari subhalaman.
- [x] `HeroCharacter` bisa diakses keyboard (Enter/Space), timer reaksi dibersihkan saat unmount.
- [x] `StatusLed` mengenali status `Concept`.
- [x] `/produk`: filter kategori punya `aria-pressed` dan grup berlabel.
- [x] Tes data ditambah: slug eksperimen unik, id produk unik, link produk valid.
- [x] Verifikasi: `npm run lint`, `npx tsc --noEmit`, `npm run test` (7 tes), `npm run build` lolos.

## Catatan

- Build memberi warning turbopack root karena `package-lock.json` dianggap di luar Git repo; tidak fatal.
- Screenshot project belum ada; taruh di `public/screenshots/` sesuai placeholder README.
