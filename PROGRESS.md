# Progres Portfolio

Tanggal: 22 Desember 2026  
Branch: `feat/datapulse-live`  
Environment: Node `v24.21.0`, npm `11.19.0`

## Perintah pemilik

- Hapus karakter Bit dari web portfolio; konten dan proyek lain jangan diubah.
- Review agar web bisa berjalan dengan baik, siap push Git, dan deploy Vercel.
- Tulis progress baru di file ini.

## Penghapusan Bit

- [x] Hapus folder `src/components/bit/`: `Bit.tsx`, `BitPortrait.tsx`, `BitProvider.tsx`, `BitSlot.tsx`, `bitBrain.ts`, `bitBrain.test.mjs`, `types.ts`.
- [x] `src/app/layout.tsx`: hapus `BitProvider` dan `BitSlot`.
- [x] `src/components/ui/Navbar.tsx`: hapus `useBit`, ikon `Bot`, toggle Bit desktop dan mobile.
- [x] `src/app/not-found.tsx`: hapus `BitPortrait`, teks kabel Bit, dan `BIT.STATUS`; copy dibuat netral.
- [x] `src/app/opengraph-image.tsx`: alt menjadi "Audrey Raymond portfolio"; wajah Bit diganti monogram `AR`.
- [x] `package.json`: hapus script `test:bit`.
- [x] `README.md`: hapus struktur `src/components/bit/` dan catatan `localStorage` Bit.
- [x] `src/data/portfolio.ts`: hapus field data khusus Bit (`nameId`, `roleId`, `taglineId`, `bioId`, `interestsId`, `personalityId`, `availabilityId`, `descriptionId`) dan teks "Bit narration"/"Bit hints" di deskripsi proyek.
- [x] Hapus salinan Bit lama di `.tmp/` (`Bit.tsx`, `BitProvider.tsx`, `BitPortrait.tsx`, `BitSlot.tsx`, `bitBrain.ts`, `bitBrain.test.mjs`, `bit-types.ts`).
- [x] Dibiarkan: komponen non-Bit (`Chibi`, `HeroCharacter`, `AssistantCard`, dll.).

## Perbaikan agar berjalan

- [x] `node_modules` rusak (hanya `@next/swc-win32-x64-msvc`). Proses `next start` yang mengunci file dihentikan, lalu `npm ci`: 355 paket, 0 vulnerability.
- [x] `src/components/sections/Hero.tsx`: `lucide-react` v1.94 tidak lagi mengekspor `Github`/`Linkedin`; diganti `GitBranch`/`Link`.
- [x] `src/components/sections/Hero.tsx`: apostrof `I'M` di-escape agar lolos aturan `react/no-unescaped-entities`.

## Verifikasi

- [x] `npx tsc --noEmit`: lolos.
- [x] `npm run lint`: lolos.
- [x] `npm run build`: lolos; 24 route termasuk `/opengraph-image`, sitemap, robots.
- [x] Smoke test server production (port 3210): `/`, `/projects/wirelens`, `/experiments/nn-visualizer`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image` merespons `200`; URL acak merespons `404` tanpa teks Bit; halaman utama tanpa marker Bit.
- [ ] Deploy Vercel: belum dijalankan (butuh akun/login). Build production siap deploy.
- [ ] Commit/push: belum dilakukan.

## Catatan

- Build memberi warning turbopack root karena `package-lock.json` dianggap di luar Git repo; tidak fatal.
- Server `next start` lama yang dihentikan saat install perlu dijalankan ulang jika ingin preview.
