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

## Catatan

- Build memberi warning turbopack root karena `package-lock.json` dianggap di luar Git repo; tidak fatal.
- Screenshot project belum ada; taruh di `public/screenshots/` sesuai placeholder README.
