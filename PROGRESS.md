# Progres Redesign Portfolio

Repo: `https://github.com/almondaja/portfolio.git`  
Branch kerja: `redesign/character`  
Baseline: 21 Desember 2026, commit `d5a9bcc`

## Baseline (sebelum perubahan)

- `npm ci`: lolos; 355 paket, 0 vulnerability. Ada warning peer dependency `eslint@10` vs plugin bawaan `eslint-config-next` (bukan error).
- `npm run lint`: lolos, exit 0.
- `npm run build`: lolos, exit 0; 23 halaman statis/partial prerender.
- Environment: Node `v24.21.0`, npm `11.19.0`.
- Font Google berhasil diakses saat baseline; tidak perlu menonaktifkan font.

## Tahap 1 — Perbaikan bug

- [x] `Projects.tsx`: satu badge status untuk semua proyek; `Featured` hanya fallback.
- [x] `Hero.tsx`: ikon sosial memakai opacity hover/focus yang benar.
- [x] `Contact.tsx`: `aria-label` GitHub dan LinkedIn.
- [x] `CustomCursor.tsx`: posisi/hover/visibility memakai motion value; kursor asli hanya disembunyikan setelah kursor pengganti ter-render.
- [x] `Hero.tsx` dan `About.tsx`: teks dari `personalInfo`.
- [x] Judul halaman detail memakai akhiran `| Audrey Raymond`.
- [x] `projects/[slug]` dan `experiments/[slug]`: pembacaan `params` dipindah ke child di dalam `<Suspense>` untuk menghilangkan error dev `instant-shell-url-data`.

### Verifikasi Tahap 1

- `npm run lint`: lolos, exit 0.
- `npx tsc --noEmit`: lolos, exit 0.
- `npm run build`: lolos, exit 0; 23 halaman.
- `next dev`: stderr bersih setelah request `/`, detail project, detail experiment, dan 404 root.
- Catatan: dengan Cache Components, slug detail yang tidak dikenal merespons streaming `200` + UI not-found (status 404 hanya untuk route yang tidak cocok); root 404 tetap `404`.
- Screenshot dan Lighthouse: belum dijalankan (masuk verifikasi akhir).

## Catatan keputusan

- Tahap 1 hanya memperbaiki bug yang diminta; teks Indonesia di konten dan mismatch klaim PromptForge belum diubah (masuk Tahap 4).
- Belum ada dependency baru.
- `CustomCursor` tidak memakai state React per gerakan; posisi, hover, dan opacity memakai motion value. Native cursor dimatikan lewat class `custom-cursor-active` hanya setelah elemen kursor ter-render dan opacity > 0.

## Belum / perlu dari pemilik

- Screenshot proyek, CV, foto (opsional).
- Status asli FlowState, GhostPing, DataPulse.
- Catatan eksperimen.
