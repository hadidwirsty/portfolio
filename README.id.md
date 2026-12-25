[English](README.md) · **Bahasa Indonesia**

# Portofolio dan CV Interaktif

![Muhammad Hadid Wiransetyo · Portofolio](assets/readme/hero-id.webp)

Saya Muhammad Hadid Wiransetyo, Frontend Engineer yang berdomisili di Semarang. Situs dwibahasa ini memuat proyek yang saya kerjakan untuk perusahaan, dua studi kasus teknis, dan dokumen karier dalam bahasa Indonesia dan Inggris.

[Kunjungi situs](https://hadidwirsty.vercel.app/) · [Jelajahi proyek](https://hadidwirsty.vercel.app/portfolio) · [Keahlian teknis](https://hadidwirsty.vercel.app/stack) · [Kontak](https://hadidwirsty.vercel.app/contact)

## Dokumen karier

| Dokumen | Bahasa Inggris | Bahasa Indonesia |
|---|---|---|
| CV · 2 halaman | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-CV-2026.pdf) | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-CV-2026-ID.pdf) |
| Sorotan Portofolio · 5 halaman | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-Highlights-2026.pdf) | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-Highlights-2026-ID.pdf) |
| Presentasi Portofolio · 15 halaman | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026.pdf) | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026-ID.pdf) |

## Jelajahi lini masa proyek

Saring proyek berdasarkan pengalaman, buka rincian untuk melihat lingkup pekerjaan dan teknologi, atau baca studi kasus untuk memahami keputusan teknisnya. [Halaman portofolio](app/portfolio/page.tsx) juga menyediakan dua dokumen portofolio sesuai bahasa pilihan.

![Lini masa proyek, penyaring, dan pilihan unduhan dokumen](assets/readme/desktop-id.webp)

<details>
<summary>Tampilan ponsel · Beranda bertema gelap dan proyek bertema terang</summary>

<img src="assets/readme/mobile-id.webp" width="600" alt="Beranda dan lini masa proyek pada ponsel">

</details>

## Studi kasus

![Studi kasus HiBlow Fleet dan Netmonk Analytics](assets/readme/cases-id.webp)

### [HiBlow Fleet](https://hadidwirsty.vercel.app/portfolio/hiblow-fleet)

Ikuti satu pengiriman truk dari pencatatan ritase hingga pelaporan keuangan. Bandingkan perlakuan biaya operasional dan tabungan armada, lalu telusuri perhitungannya di [demo publik](https://github.com/hadidwirsty/hiblow-fleet-demo).

### [Netmonk Analytics](https://hadidwirsty.vercel.app/portfolio/netmonk)

Saat magang di Telkom Indonesia, saya membuat tampilan awal untuk memantau pesanan layanan. Dalam skripsi di UGM, saya mengembangkan prototype tersebut dengan JWT bertanda tangan untuk menyematkan dashboard Metabase. [Lihat kode halaman](app/portfolio/netmonk/page.tsx).

## Cara kerja situs

Situs ini menggunakan Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, dan Framer Motion. Modul data lokal menyediakan isi lini masa proyek dan studi kasus.

Bahasa yang dipilih menentukan deskripsi proyek dan tautan unduhan. Folder [public/cv](public/cv/) berisi enam berkas PDF. CV, ringkasan portofolio, dan presentasi lengkap masing-masing tersedia dalam bahasa Indonesia dan Inggris.

```mermaid
flowchart TD
  L["Bahasa"] --> H["Tautan unduhan"]
  H --> B["public/cv"]
  B --> F["Berkas PDF"]
  D["Data proyek"] --> P["Proyek publik"]
  P --> R["Rute Next.js"]
  L --> T["Lini masa dan studi kasus"]
  R --> T
```

| Implementasi | Hal yang dapat ditelusuri |
|---|---|
| [Konteks bahasa](lib/language-context.tsx) | React Context menyediakan teks sesuai bahasa. Peramban menyimpan pilihan bahasa secara lokal. Pergantian tema memakai next-themes. |
| [Data proyek publik](lib/public-portfolio-data.ts) | Telusuri pemilihan proyek untuk tampilan publik. |
| [Pembuka portofolio](components/portfolio/portfolio-hero.tsx) | Bahasa aktif menentukan label dan berkas unduhan. [Pengujian komponen](tests/components/portfolio-hero.test.ts) memeriksa implementasinya. |
| [Efek air ASCII](components/ui/ascii-water-reveal.tsx) | Pelajari efek interaktif di beranda dan [pengujiannya](tests/components/ascii-water-reveal.test.ts). |

## Pengembangan lokal

Gunakan Node.js 22.13 atau lebih baru dan pnpm 11.20.0 sesuai [package.json](package.json). PDF publik sudah tersedia sehingga situs dapat dijalankan tanpa pembuat dokumen.

```sh
git clone https://github.com/hadidwirsty/portfolio.git
cd portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Buka [localhost:3000](http://localhost:3000). Telusuri [rute](app/), [komponen](components/), [data dan utilitas](lib/), serta [pengujian](tests/).

<details>
<summary>Pengaturan kompilasi opsional</summary>

- `SHOW_STACK_CERTIFICATIONS` mengatur arsip sertifikat di `/stack`. Secara bawaan arsip tampil selama pengembangan dan tersembunyi saat produksi. Gunakan nilai `true` sebelum kompilasi untuk menampilkannya saat produksi.
- `SHOW_ALL_PAGES=true` membuka rute dalam pemeliharaan yang dikonfigurasi di [maintenance.ts](lib/maintenance.ts) dan [proxy.ts](proxy.ts).

</details>

## Verifikasi

```sh
pnpm test
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm start
```

Rangkaian pengujian Node.js mencakup [konsistensi konten](tests/lib/cv-content-sync.test.ts) dan [penyaring proyek](tests/lib/portfolio-experience-filter.test.ts). Untuk pemeriksaan manual, ganti bahasa, muat ulang, buka kedua studi kasus, dan periksa bahasa dokumen unduhan. Periksa fokus papan ketik, pengurangan gerak, dan tata letak layar sempit pada kedua tema.

[GitHub](https://github.com/hadidwirsty) · [LinkedIn](https://linkedin.com/in/hadidwirsty) · [Email](mailto:m.hadid.2001@gmail.com)

© 2026 Muhammad Hadid Wiransetyo. Seluruh hak cipta dilindungi undang-undang.
