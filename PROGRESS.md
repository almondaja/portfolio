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

## Tahap 2 — Identitas visual "Meja Kerja IoT"

Rencana disetujui pemilik sebelum coding.

- [x] Token warna: bench `#0F120E`, panel `#1A2018`, paper `#F2EBDD`, muted `#A3AC9B`, board `#63B57A`, copper `#E0A458`.
- [x] Tipografi: `Newsreader` untuk display/prosa, `IBM Plex Mono` untuk label teknis; keduanya via `next/font/google`.
- [x] Rail sirkuit vertikal di desktop dengan progress scroll + node section aktif; garis/node tipis di tiap section untuk mobile; `prefers-reduced-motion` statis.
- [x] Hero simetris dihapus: layout asimetris, nama besar, area bench kosong sebagai slot Bit Tahap 3.
- [x] About dan Skills tanpa kartu ikon seragam; memakai `personalInfo.interests`, `personalInfo.personality`, dan `skills`.
- [x] Projects/Experiments menjadi modul dengan LED status + ilustrasi SVG skematik per slug (12 proyek, 4 eksperimen).
- [x] Navbar, halaman detail, dan Contact memakai token/token tipografi baru; label timeline detail berbahasa Inggris (`Coursework`, `Build log`, `Timeline`).
- [x] Dihapus gradasi cyan-ungu, blob blur, kartu kaca seragam, dan ikon placeholder.

### Verifikasi Tahap 2

- `npm run lint`: lolos, exit 0.
- `npx tsc --noEmit`: lolos, exit 0.
- `npm run build`: lolos, exit 0; 23 halaman.
- `next dev`: stderr bersih setelah request `/`, detail project, detail experiment, dan 404 root.
- CSS production menghasilkan kelas token (`text-copper`, `bg-bench`, `--color-copper`).
- Screenshot, Lighthouse, dan aksesibilitas browser penuh masuk verifikasi akhir.

## Tahap 3 — Karakter animasi "Bit"

- [x] SVG orisinal: badan papan mikrokontroler, antena LED, layar wajah, pin, trace, dan kaki.
- [x] Idle: bernapas halus, berkedip, LED antena berdenyut.
- [x] Desktop: mata mengikuti kursor; Hero melambai dan menyapa sekali.
- [x] Reaksi per section lewat `IntersectionObserver`:
  - About: penasaran (alis/mata mutur).
  - Skills: menyolder (lengan + ujung tembaga).
  - Projects: menunjuk kartu yang di-hover (`data-project-card`).
  - Experiments: kacamata lab.
  - Contact: memegang amplop.
- [x] Klik/Enter membuka dialog pendek yang bergantian; isi hanya dari `portfolio.ts`; Escape/close button; keyboard-accessible dan berlabel.
- [x] Bit dimuat client-only lewat `BitSlot` + `next/dynamic` (`ssr: false`); halaman tetap SSR.
- [x] Toggle Bit di Navbar/mobile menu; preferensi disimpan di `localStorage` key `audrey.bit.enabled` dengan `try/catch`.
- [x] `prefers-reduced-motion`: pose statis, tanpa tracking cursor/scroll; animasi hanya `transform`/`opacity`; animasi dihentikan saat tab tidak aktif.
- [x] Bit ditempatkan di slot header/panel agar tidak menutupi teks atau tombol; mobile 360px tanpa overflow.

### Verifikasi Tahap 3

- `npm run lint`: lolos, exit 0.
- `npx tsc --noEmit`: lolos, exit 0.
- `npm run build`: lolos, exit 0; 23 halaman.
- Playwright Edge desktop:
  - `BIT_COUNT=6`
  - dialog terbuka, berganti pesan, dan tertutup dengan Escape.
  - toggle hide/show berfungsi; `localStorage` `false` bertahan setelah reload.
  - `OVERFLOW=0`, `ERRORS=[]`.
- Playwright Edge mobile 360px + reduced motion:
  - `MOBILE_BIT_COUNT=6`
  - `REDUCED_MOTION=true`
  - `MOBILE_OVERFLOW=0`
  - `OVERLAPS=[]`
  - `ERRORS=[]`.
- Dev server: tidak ada error hydration/runtime; hanya warning filesystem lambat dari Next dev.

## Tahap 4 — Isi dan kejujuran konten

- [x] Konten proyek di `portfolio.ts` diterjemahkan ke Inggris, termasuk nama display proyek.
- [x] FlowState, GhostPing, DataPulse memakai status netral `Concept`; FlowState tidak lagi `featured`.
- [x] Badge `Featured` fallback dihapus dari card/detail; highlight memakai kelompok `Featured projects`.
- [x] Projects dikelompokkan: WireLens + PromptForge sebagai featured, FlowState/GhostPing/DataPulse sebagai other builds, coursework dalam daftar ringkas.
- [x] Field opsional `Experiment.notes?: string[]` ditambahkan; belum ada nilai notes.
- [x] Tombol Explore dan entri sitemap eksperimen hanya muncul bila `notes` tersedia; saat ini keduanya kosong.
- [x] Halaman detail eksperimen tanpa notes tetap tersedia di URL lama, tetapi tidak ditautkan/sitemap.
- [x] OG image dibuat via `next/og` di `src/app/opengraph-image.tsx` (Bit + nama).
- [x] README diganti dengan dokumentasi project, setup, struktur folder, dan catatan konten.

### Verifikasi Tahap 4

- `npm run lint`: lolos, exit 0.
- `npx tsc --noEmit`: lolos, exit 0.
- `npm run build`: lolos, exit 0; 24 halaman termasuk `/opengraph-image`.
- Playwright Edge:
  - `FEATURED_HEADING=1`, `OTHER_HEADING=1`, `COURSEWORK_HEADING=1`.
  - `CONCEPT_BADGES=3`, `FEATURED_BADGES=0`.
  - `EXPERIMENT_LINKS=0`, `SITEMAP_HAS_EXPERIMENTS=false`.
  - `OG_STATUS=200`, `OG_TYPE=image/png`, `OG_BYTES=41245`.
  - `MOBILE_OVERFLOW=0`, `ERRORS=[]`.

## Catatan keputusan

- Bit menggunakan komponen klien terpisah (`src/components/bit/`) dan dimuat lazily; tidak menambah dependency.
- Hero reveal dipindah ke CSS (`hero-reveal`) agar reduced motion tidak menyebabkan hydration mismatch; rail memakai override CSS `.rail-progress`.
- Contact diperbaiki dengan `min-w-0` pada grid/flex agar link panjang tidak melebar di mobile.
- Teks dialog Bit hanya memakai data dari `portfolio.ts`; tidak ada klaim baru.
- Tidak ada dependency baru. Font Google diakses melalui `next/font/google`; build berhasil.
- Tahap 4: konten proyek dan nama display diterjemahkan ke Inggris. Status FlowState/GhostPing/DataPulse masih sementara `Concept` menunggu konfirmasi pemilik.
- PromptForge: portfolio menyebut OpenAI/Anthropic/Gemini tetapi timeline menyebut model lokal. Repo PromptForge lokal mendokumentasikan adapter OpenAI/Anthropic/Gemini + OpenAI-compatible gateway, tanpa mention Ollama eksplisit; perlu konfirmasi apakah model lokal berjalan lewat gateway atau klaim perlu disesuaikan.
- Halaman detail eksperimen tanpa notes tetap tersedia di URL lama untuk mempertahankan URL; Explore/sitemap baru aktif ketika notes diisi.
- `CustomCursor` tidak memakai state React per gerakan; posisi, hover, dan opacity memakai motion value. Native cursor dimatikan lewat class `custom-cursor-active` hanya setelah elemen kursor ter-render dan opacity > 0.

## Belum / perlu dari pemilik

- Screenshot proyek, CV, foto (opsional).
- Konfirmasi status asli FlowState, GhostPing, DataPulse (saat ini `Concept` sementara).
- Catatan eksperimen (`notes`) untuk mengaktifkan tombol Explore dan entri sitemap.
- Konfirmasi klaim/model PromptForge (technologies vs timeline model lokal).


## Tahap 5 — Finalisasi dan verifikasi (21 Desember 2026)

- [x] PromptForge diperjelas berdasarkan repo dan konteks pemilik: Gemini sudah dipakai pemilik; adapter OpenAI/Anthropic ada di source, bukan klaim pemakaian teruji. Analisis prompt bersifat heuristik, bukan AI evaluator. Penilaian respons manual hanya berlaku dalam sesi dan tidak disimpan.
- [x] FlowState, GhostPing, DataPulse tetap `Concept`; deskripsi, solusi, masalah, dan roadmap ditandai sebagai rencana. Eksperimen berstatus `In Progress`; tidak ada notes rekaan, tombol Explore tetap tersembunyi, eksperimen tanpa notes tidak masuk sitemap.
- [x] Halaman 404 khusus Bit + kabel terputus, tombol pulang, target skip-link keyboard; ikon hamburger diberi `aria-hidden`.
- [x] Skip link global menuju konten utama; semua route halaman utama, detail project/experiment, dan 404 punya target `main-content`.
- [x] Screenshot `screenshots/before-{360,768,1440}.png` diambil dari situs live; `screenshots/after-{360,768,1440}.png` dari server production lokal hasil build. Keenam PNG diverifikasi dimensi dan header filenya: `360x1200`, `768x1200`, `1440x1200`. Direktori screenshot di-ignore Git; tampilan perlu ditinjau pemilik di viewer gambar.

### Verifikasi final

- [x] `npm run lint`: lolos (exit 0).
- [x] `npx tsc --noEmit`: lolos (exit 0).
- [x] `npm run build`: lolos; 24 route statis/partial prerender, termasuk OG image.
- [x] `git diff --check`: lolos.
- [x] Server production lokal: `/` 200; route acak 404 menampilkan 404 kustom, Bit, kabel terputus, dan target skip-link; `/projects/promptforge` 200 dengan klaim Gemini + analisis heuristik. Slug project/experiment tak dikenal juga mengembalikan 404 pada build production.
- [x] Sitemap, robots, Open Graph image: 200. Sitemap tidak memuat eksperimen yang belum punya notes.
- [x] Hitung rasio kontras warna teks tema terhadap bench/panel: paper 15.90:1/14.01:1, muted 8.02:1/7.07:1, board 7.56:1/6.66:1, copper 8.64:1/7.61:1; semuanya melewati WCAG AA teks normal (4.5:1). Pemeriksaan ini kalkulasi token, bukan audit otomatis seluruh elemen.
- [x] Screenshot sebelum/sesudah 360, 768, 1440 px dilihat; tidak terlihat overflow horizontal atau elemen terpotong pada tangkapan layar.
- [ ] Lighthouse mobile: tidak dijalankan; CLI tidak terpasang dan instalasi sebelumnya terhenti `ECONNRESET`. Tidak ada skor yang dikarang.
- [ ] Uji ulang interaksi keyboard, menu mobile, console/hydration, dan reduced-motion melalui browser automation: Edge headless menghasilkan PNG, tetapi sesi remote debugging/CDP tidak tersedia di lingkungan ini. Catatan uji Playwright Tahap 3/4 di atas adalah hasil sebelumnya, bukan pengujian ulang tahap ini.

## Perlu dari pemilik / keputusan tertunda

- Screenshot proyek, CV, foto opsional.
- Konfirmasi status nyata FlowState, GhostPing, DataPulse (sementara `Concept`).
- Notes eksperimen faktual jika ingin tombol Explore dan sitemap menautkannya.
- Ulas screenshot lokal sebelum push. Belum ada commit atau push; branch tetap `redesign/character` dan menunggu persetujuan pemilik.

## Tahap 6 — Bit global, asisten, dan tour

- [x] Branch `feat/bit-assistant` dibuat dari `origin/main` terbaru (`19e6c63`); tidak push/merge.
- [x] Satu Bit global dimuat client-only via `BitSlot` di root layout; instance section dihapus. Halaman 404 memakai portrait statis, bukan instance kedua.
- [x] Posisi pointer memakai Framer Motion values/spring tanpa React render per mousemove; diam saat cursor idle/dekat, menghindari controls/teks, clamp viewport. Mobile patrol idle dihentikan saat sentuh/ketik; `prefers-reduced-motion` statis, tetap mencari posisi aman.
- [x] Outfit SVG per section (`hero`, About, Skills, Projects, Experiments, Contact), transisi opacity, topi malam lokal. Mood idle/thinking/speaking/confused.
- [x] Mini input tanya jawab, tanpa riwayat; teks plain React; Enter kirim, Escape tutup + pulihkan fokus. Jawaban berpijak pada `portfolio.ts`, bilingual, fuzzy typo ringan, context follow-up. Pengalaman kerja diarahkan ke LinkedIn; Concept disebut rencana; injection/topik luar ditolak.
- [x] 58 unit cases Node bawaan: seluruh proyek, ID/EN, typo, context, tour, topik luar, injection, pengalaman kerja.
- [x] Tour membacakan semua section dan tiap project, scroll/posisi Bit, ID/EN, captions; Pause, Skip, Stop, Mute. Tanpa Web Speech, captions dan Skip tetap jalan.
- [x] `npm run test:bit`: 58/58; `npx tsc --noEmit`, `npm run lint`, `npm run build`: lolos. Build menghasilkan 24 route.
- [x] Chromium browser automation production build 1440×900 dan 360×800, termasuk reduced motion: satu instance; click/Enter/Q&A/follow-up/Escape/focus restore; tour pause/skip/stop/mute; section outfit/night cap; no speech; no injection rendering; overflow 0; controls/Bit dalam viewport; console/page errors kosong.
- [ ] Suara alami dan perilaku audio di ponsel fisik belum diverifikasi; Web Speech API bergantung browser, voice terpasang, dan interaksi pengguna.
- [ ] Hasil visual screenshot automation dibuat di `.tmp` dan dibersihkan; screenshot permanen tidak ditambahkan.
