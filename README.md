<div align="center">

# Portfolio & Interactive CV — Muhammad Hadid Wiransetyo

**Frontend Engineer** berbasis di Semarang, Indonesia.  
Membangun antarmuka web yang rapi, cepat, dan tahan lama.

[![Website](https://img.shields.io/badge/Live_Demo-hadidwirsty.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://hadidwirsty.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/)

<p align="center">
  <a href="https://hadidwirsty.vercel.app"><strong>Kunjungi Situs Web »</strong></a>
  <br />
  <br />
  <a href="https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-CV-2026.pdf">Unduh CV (English)</a>
  ·
  <a href="https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-CV-2026-ID.pdf">Unduh CV (Bahasa Indonesia)</a>
  ·
  <a href="https://linkedin.com/in/hadidwirsty">LinkedIn</a>
  ·
  <a href="mailto:m.hadid.2001@gmail.com">Kirim Email</a>
</p>

</div>

---

## 🌟 Sekilas Proyek

Repositori ini memuat kode sumber untuk situs web portofolio personal dan kurikulum vitae interaktif **Muhammad Hadid Wiransetyo**. Situs ini memakai **Next.js 16 (App Router)**, **React 19**, **TypeScript** (*strict mode*), dan **Tailwind CSS v4**. Pengunjung dapat menjelajahi proyek, membaca studi kasus, dan mengunduh CV dalam bahasa Indonesia atau Inggris.

---

## ✨ Fitur Unggulan

- 🕹️ **Beranda interaktif.** Tata letak bento dengan efek ripple ASCII, navigasi ke subhalaman, dan unduhan CV sesuai bahasa aktif.
- 🚚 **Portofolio dan studi kasus.** Timeline, filter, dan dialog proyek tersedia di `/portfolio`. Studi kasus bilingual HiBlow Fleet membahas pencatatan ritase dan dua keputusan teknis di `/portfolio/hiblow-fleet`.
- 🌐 **Bahasa dan tema.** Bahasa Indonesia dan Inggris dikelola melalui React Context. Preferensi bahasa disimpan di `localStorage`, dan tema gelap atau terang dikelola dengan `next-themes`.
- 🛠️ **Halaman status.** Halaman pemeliharaan dan 404 memakai tipografi piksel responsif. Saat ini semua rute portofolio aktif karena `HIDDEN_PATHS` dan matcher di `proxy.ts` kosong.
- 📄 **CV PDF.** Dua PDF publik tersedia di `public/cv/` dan masing-masing memuat lima tautan verifikasi sertifikat. Generator dan PDF untuk penggunaan privat disimpan di workspace lokal.

---

## 🛠️ Tech Stack

| Kategori | Teknologi | Keterangan |
|---|---|---|
| **Framework** | Next.js 16.2.6 (App Router) | Turbopack compilation, Next.js 16 Proxy (`proxy.ts`), & SSG prerendering |
| **UI Runtime** | React & React DOM 19.2.4 | React 19 primitives & Server/Client boundaries |
| **Bahasa** | TypeScript ^5 | Strict mode aktif dengan type-safety menyeluruh |
| **Styling** | Tailwind CSS v4 + tw-animate-css | Sintaks modern `@theme`, token OKLCH, container queries, tanpa `tailwind.config.ts` |
| **Animasi** | Framer Motion ^14.10.1 + Pure CSS Keyframes | Animasi bento dashboard, transisi interaktif, dan gelombang teks piksel |
| **Primitif UI** | shadcn/ui (`base-nova` style) | Komponen primitif berbasis `@base-ui/react` |
| **Tipografi** | Google Fonts via `next/font/google` | Inter (Sans), Geist Mono (Code), Fraunces (Editorial Serif), Pixelify Sans (Retro) |
| **Ikon** | Lucide React | Ikon SVG modular & custom brand icons |
| **Tema** | next-themes | Class-based dark mode management |
| **Package Manager** | pnpm 11.20.0 | Deterministic lockfile v9 |
| **Pengujian** | Node.js Test Runner | Tes TypeScript dijalankan dengan `pnpm test` |

---

## 📁 Struktur Direktori

```
portfolio/
├── app/                   # Rute Next.js App Router
│   ├── about/
│   ├── contact/
│   ├── portfolio/
│   │   └── hiblow-fleet/  # Studi kasus HiBlow Fleet
│   ├── stack/
│   ├── maintenance/
│   └── not-found.tsx
├── components/            # Komponen UI, animasi, dan seksi halaman
├── hooks/                 # Hook bersama
├── lib/                   # Data bilingual, proyeksi data publik, dan utilitas
├── proxy.ts               # Konfigurasi dan handler maintenance
├── tests/                 # Tes komponen, utilitas, dan integrasi
└── public/
    ├── images/            # Aset visual publik
    └── cv/                # Dua PDF publik (ID dan EN)
```

---

## 🚀 Menjalankan Secara Lokal

Gunakan **Node.js 22.13 atau lebih baru** dan **pnpm 11.20.0**, sesuai versi package manager di `package.json`. [Kompatibilitas Node.js dan pnpm](https://pnpm.io/installation#compatibility)

```bash
# 1. Clone repositori
git clone https://github.com/hadidwirsty/portfolio.git
cd portfolio

# 2. Pasang dependensi
pnpm install

# 3. Jalankan development server
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) pada peramban Anda.

### Perintah Kualitas Kode & Pengujian

```bash
# Menjalankan tes TypeScript
pnpm test

# Validasi tipe TypeScript
pnpm typecheck

# Audit kode dengan ESLint
pnpm lint

# Format kode otomatis dengan Prettier
pnpm format

# Kompilasi dan jalankan build produksi secara lokal
pnpm build
pnpm start
```

### Konfigurasi opsional

- `SHOW_STACK_CERTIFICATIONS=true` menampilkan arsip sertifikasi di `/stack` pada build produksi. Gunakan flag saat menjalankan `pnpm build`. Arsip tampil secara bawaan saat `pnpm dev`, dan `SHOW_STACK_CERTIFICATIONS=false` menyembunyikannya.
- `SHOW_ALL_PAGES=true` melewati mode pemeliharaan jika rute tersembunyi dikonfigurasi di `lib/maintenance.ts` dan `proxy.ts`.

---

## 👤 Kontak & Profil

- **Nama:** Muhammad Hadid Wiransetyo
- **Peran:** Frontend Engineer
- **Lokasi:** Semarang, Indonesia
- **Situs Web:** [hadidwirsty.vercel.app](https://hadidwirsty.vercel.app)
- **LinkedIn:** [linkedin.com/in/hadidwirsty](https://linkedin.com/in/hadidwirsty)
- **GitHub:** [github.com/hadidwirsty](https://github.com/hadidwirsty)
- **Email:** [m.hadid.2001@gmail.com](mailto:m.hadid.2001@gmail.com)

---

## 📄 Lisensi & Hak Cipta

© 2026 Muhammad Hadid Wiransetyo. Seluruh hak cipta dilindungi undang-undang.
