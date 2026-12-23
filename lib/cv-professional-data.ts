import { bi, type Bi } from "./cv-data.ts"

// Source records used by server-side projections.
export type ExperienceEntry = {
  id: string
  company: string
  role: Bi
  period: Bi
  location: Bi
  employmentType: Bi
  overview: Bi
  summary?: Bi
  points: Bi[]
  projectIds: string[]
}

export const netmonkInternship = bi(
  "Saat magang pada 2023, saya memelihara antarmuka Netmonk HI. Untuk Netmonk Analytics, saya mengembangkan halaman masuk, menyematkan dasbor Metabase, dan mengerjakan tampilan pemantauan pesanan layanan.",
  "During my 2023 internship, I maintained the Netmonk HI interface. For Netmonk Analytics, I built the login page, embedded Metabase dashboards, and worked on the service order-tracking screens."
)

export const netmonkThesis = bi(
  "Untuk skripsi UGM pada 2024, saya membangun backend Express.js dan MongoDB, menambahkan pembaruan token sesi otomatis, dan memakai JWT bertanda tangan untuk akses dasbor Metabase tertanam.",
  "For my 2024 UGM thesis, I built the Express.js and MongoDB backend, added automatic session token renewal, and used signed JWTs to control access to embedded Metabase dashboards."
)

export const experience: ExperienceEntry[] = [
  {
    id: "sigma",
    company: "PT Sigma Cipta Caraka (Telkomsigma)",
    role: bi("Junior Programmer", "Junior Programmer"),
    period: bi("Nov 2024 – Okt 2026", "Nov 2024 – Oct 2026"),
    location: bi(
      "Yogyakarta, Indonesia (On-site)",
      "Yogyakarta, Indonesia (On-site)"
    ),
    employmentType: bi("Kontrak", "Contract"),
    overview: bi(
      "Saya berkontribusi pada pengembangan dan pemeliharaan 10 proyek web enterprise. Pekerjaan saya mencakup arsitektur frontend, alur persetujuan, dasbor operasional, dan penguatan keamanan aplikasi.",
      "I helped develop and maintain 10 enterprise web projects. My work covered frontend architecture, approval workflows, operational dashboards, and security improvements for existing applications."
    ),
    summary: bi(
      "Saya mengembangkan dan memelihara antarmuka untuk 10 proyek web perusahaan bagi klien B2B dan unit internal Telkom Group dengan Next.js, React, Angular 18, Vue, dan Blazor. Dalam tim Agile/Scrum lintas fungsi, saya menerjemahkan kebutuhan bisnis menjadi komponen yang dapat digunakan ulang, mengintegrasikan API, dan memperkuat keamanan sisi klien.",
      "I developed and maintained frontends for 10 enterprise web projects for B2B clients and internal Telkom Group teams using Next.js, React, Angular 18, Vue, and Blazor. In cross-functional Agile/Scrum teams, I translated business requirements into reusable components, integrated APIs, and improved client-side security."
    ),
    points: [
      bi(
        "Whistleblowing System (WBS Internal): Mengembangkan antarmuka sistem internal WBS Telkomsigma dengan Next.js (App Router), React 19, TypeScript, dan TanStack Query. Membangun dasbor Recharts, penelaahan kasus bertahap, pencatatan laporan multikanal, dan kuesioner. Menambahkan validasi tipe berkas di frontend dan mengintegrasikan unggahan bukti dengan layanan pemindaian ClamAV.",
        "Whistleblowing System (Internal WBS): Developed Telkomsigma's internal WBS interfaces with Next.js (App Router), React 19, TypeScript, and TanStack Query. Built Recharts dashboards, staged case review, multi-channel report registration, and questionnaires. Added client-side file type validation and integrated evidence uploads with the ClamAV scanning service."
      ),
      bi(
        "MONARA 2.0 (Monitoring Natal-Tahun Baru dan Ramadan): Mengembangkan fitur dasbor tiket dengan Recharts dan modul data master penyedia, kategori, serta shift untuk memantau sekitar 40 penyedia layanan selama periode siaga hari raya menggunakan Next.js (App Router) dan React 19. Menambahkan unggah bukti penanganan dan validasi jadwal shift.",
        "MONARA 2.0 (Christmas, New Year & Ramadan Monitoring): Developed ticket dashboard features with Recharts and master data screens for providers, categories, and shifts used to monitor around 40 service providers during holiday standby operations using Next.js (App Router) and React 19. Added evidence uploads and shift schedule validation."
      ),
      bi(
        "Info Tender (LPSE & SiRUP): Mengembangkan katalog tender LPSE pada 2025 dan menambahkan katalog SiRUP, dasbor Recharts, serta perbandingan berdampingan pada 2026. Mengintegrasikan pengaturan kata kunci dan kode KBLI dengan REST API serta pelacak durasi kunjungan berbasis rute.",
        "Info Tender (LPSE & SiRUP): Developed the LPSE tender catalog in 2025 and added the SiRUP catalog, Recharts dashboards, and side-by-side comparisons in 2026. Integrated keyword and KBLI code settings with a REST API and built a route-based dwell tracker."
      ),
      bi(
        "Alisa 2.0 (Smart Contracting): Mengembangkan konfigurasi kontrak untuk Infomedia Nusantara dengan React 19 dan Ant Design 5, termasuk pengurutan tahapan dan peran persetujuan dengan seret-lepas serta pratinjau templat dari API. Berkontribusi pada konfigurasi modul jarak jauh dengan Module Federation serta navigasi bersama di Host Shell dengan Vite dan TanStack Router.",
        "Alisa 2.0 (Smart Contracting): Developed contract configuration features for Infomedia Nusantara with React 19 and Ant Design 5, including drag-and-drop ordering for stages and approval roles and template previews loaded from an API. Contributed to Module Federation by configuring remote modules and shared Host Shell navigation with Vite and TanStack Router."
      ),
      bi(
        "IS-WARE (Proof of Concept – PT KBI): Mengembangkan antarmuka purwarupa resi gudang dalam sprint 2 minggu untuk proposal teknis PT KBI (Grup Danareksa) dengan Next.js 15 dan React 19. Membangun formulir bertahap, alur dokumen LPK dan asuransi, riwayat status resi, dan tampilan untuk 5 peran pengguna.",
        "IS-WARE (Proof of Concept – PT KBI): Developed the frontend of a warehouse receipt prototype in a 2-week sprint for PT KBI (Danareksa Group) with Next.js 15 and React 19. Built multi-step forms, LPK inspection and insurance document workflows, receipt status history, and interfaces for 5 user roles."
      ),
      bi(
        "IMAPS BPJS Kesehatan: Mengembangkan antarmuka inventaris dan persetujuan aset tetap bagi kantor cabang BPJS Kesehatan di berbagai wilayah dengan Angular 18, TypeScript, NG-ZORRO, dan RxJS. Mengerjakan detail aset, filter satuan kerja, usulan penghapusan, serta layar manajemen pengguna dan peran. Mengintegrasikan REST API untuk alur pengajuan dan persetujuan serta mengonfigurasi header anti-clickjacking.",
        "IMAPS BPJS Kesehatan: Built fixed-asset inventory and approval interfaces for BPJS Kesehatan branch offices across regions with Angular 18, TypeScript, NG-ZORRO, and RxJS. Built asset details, organization-unit filters, disposal proposal screens, and user and role management screens. Integrated REST APIs for submissions and approvals and configured anti-clickjacking headers."
      ),
      bi(
        "CART (Continuous Automated Red Teaming): Memelihara antarmuka CART dengan Nuxt 3, Vue.js, TypeScript, dan Pinia. Menyempurnakan konfigurasi paket, pengelolaan domain klien, serta dialog tambah, detail, edit, dan hapus template pemindaian. Mengintegrasikan formulir dengan REST API dan validasi skema Vee-Validate serta Yup.",
        "CART (Continuous Automated Red Teaming): Maintained CART interfaces using Nuxt 3, Vue.js, TypeScript, and Pinia. Improved package settings, client domain management, and dialogs to create, view, edit, and delete scan templates. Integrated forms with REST APIs and schema validation using Vee-Validate and Yup."
      ),
      bi(
        "Caterine (Change Management): Memelihara frontend Change Management Telkomsigma dengan Vue 3, TypeScript, dan Pinia. Mengerjakan penambahan, penugasan ulang, penghapusan, dan pengambilalihan peninjauan CAB. Mengembangkan alur matriks 37 jenis dokumen justifikasi dan menyesuaikan izin aksi koordinator.",
        "Caterine (Change Management): Maintained Telkomsigma's Change Management frontend with Vue 3, TypeScript, and Pinia. Built CAB reviewer workflows for adding, reassigning, removing, and taking over reviews. Developed a justification workflow covering 37 document types and updated coordinator permissions."
      ),
      bi(
        "PIS MARS (Pertamina International Shipping): Mengembangkan dan memelihara antarmuka portal serta CMS Pertamina International Shipping menggunakan C#, .NET 8, dan Blazor Server. Menstandarkan komponen dan kontrak parameter, memperbaiki penanganan parameter null dan serialisasi pada editor CMS, serta memperbarui navigasi StickyMenu.",
        "PIS MARS (Pertamina International Shipping): Developed and maintained Pertamina International Shipping’s portal and CMS interfaces using C#, .NET 8, and Blazor Server. Standardized component and parameter contracts, improved null handling and serialization in the CMS editor, and updated StickyMenu navigation."
      ),
      bi(
        "Pemeliharaan Aplikasi Web Enterprise & Portal Operasional: Memelihara dua aplikasi web enterprise berbasis Vue dan Nuxt. Memperbaiki alur pengadaan, sanitasi data, dan kompatibilitas SSR Node.js 22 pada aplikasi pengadaan. Menyesuaikan header keamanan dan memvalidasi tujuan pengalihan login pada portal kemitraan.",
        "Enterprise Web Applications Maintenance & Operations Portal: Maintained two enterprise web applications built with Vue and Nuxt. Improved procurement workflows, data sanitization, and Node.js 22 SSR compatibility in the procurement application. Updated security headers and validated login redirect destinations in the partner portal."
      ),
    ],
    projectIds: [
      "imaps",
      "cart",
      "info-tender",
      "monara",
      "alisa",
      "is-ware",
      "caterine-cm",
      "wbs",
      "pis-mars",
      "cis",
    ],
  },
  {
    id: "telkom",
    company: "Telkom Indonesia",
    role: bi("Developer", "Developer"),
    period: bi("Jan 2023 – Des 2023", "Jan 2023 – Dec 2023"),
    location: bi("Jakarta, Indonesia (Remote)", "Jakarta, Indonesia (Remote)"),
    employmentType: bi("Magang", "Internship"),
    overview: bi(
      "Selama magang, saya memelihara antarmuka Netmonk HI dan mulai mengembangkan antarmuka Netmonk Analytics untuk memantau pesanan layanan telekomunikasi.",
      "During my internship, I maintained the Netmonk HI interface and started building the Netmonk Analytics frontend to track telecom service orders."
    ),
    points: [netmonkInternship],
    projectIds: ["netmonk"],
  },
]

type ProjectTechnicalDetail = {
  title: Bi
  description: Bi
}

function technicalDetail(
  title: Bi,
  id: string,
  en: string
): ProjectTechnicalDetail {
  return { title, description: bi(id, en) }
}

export type ProjectExternalLink = {
  label: Bi
  href: string
  note?: Bi
}

export type ProjectEntry = {
  id: string
  publicRef?: string
  name: string
  period: Bi
  company: Bi
  shortDescription: Bi
  description: Bi
  role: Bi
  tech: string[]
  roleLabel?: Bi
  highlights?: { value: string; label: Bi }[]
  technicalDetails?: ProjectTechnicalDetail[]
  caseStudyLinks?: ProjectExternalLink[]
  repositoryLinks?: ProjectExternalLink[]
  liveApp?: ProjectExternalLink
}

export const projects: ProjectEntry[] = [
  {
    id: "koridor",
    name: "Koridor",
    period: bi("Des 2026 – Sekarang", "Dec 2026 – Present"),
    company: bi("Proyek Pribadi", "Personal Project"),
    shortDescription: bi(
      "Portal studi kasus transportasi publik dengan simulasi aktif.",
      "Public transit case study portal with live simulations."
    ),
    description: bi(
      "Portal dan simulasi aktif menampilkan riwayat GPS bus dan pengamatan halte dengan data contoh, disertai diorama 3D. Layanan sisi server Armada berbasis Go masih tahap awal (pemeriksaan kesehatan layanan dan validasi lokasi), sedangkan antarmuka Armada terpisah serta antarmuka dan layanan sisi server Halte masih dalam rancangan.",
      "The live portal features simulated bus GPS history, station observations, and an interactive 3D diorama. The Go-based Armada backend is at an early stage (health checks and location validation), while the separate Armada frontend and the Halte frontend and backend are still planned."
    ),
    role: bi(
      "Saya membangun portal Koridor, papan simulasi GPS dan pengamatan halte, serta diorama 3D. Saya juga mengerjakan SEO teknis, optimasi performa, dan rancangan arsitektur Armada dan Halte.",
      "I built the Koridor portal, the GPS and station observation simulations, and the 3D dioramas. I also worked on technical SEO, performance optimization, and the Armada and Halte architecture designs."
    ),
    roleLabel: bi("Frontend & Perancang Sistem", "Frontend & Systems Designer"),
    highlights: [
      {
        value: "5",
        label: bi("titik GPS simulasi", "simulated GPS points"),
      },
      {
        value: "1 / 1 / 3",
        label: bi(
          "Repositori aktif / tahap awal / rancangan",
          "Repositories: live / early stage / planned"
        ),
      },
    ],
    technicalDetails: [
      technicalDetail(
        bi("Portal interaktif", "Interactive portal"),
        "Membangun portal studi kasus interaktif Koridor dengan papan simulasi timeline GPS dan observasi halte, diorama 3D interaktif (<model-viewer>), serta navigasi responsif dengan dukungan tema terang/gelap dan prefers-reduced-motion.",
        "Built the interactive Koridor case study portal with a GPS timeline and station observation simulation board, an interactive 3D diorama (<model-viewer>), and responsive navigation supporting light/dark themes and prefers-reduced-motion."
      ),
      technicalDetail(
        bi("Koridor Armada (rancangan)", "Koridor Armada (design)"),
        "Backend Armada tahap awal dengan pemeriksaan kesehatan layanan dan validasi lokasi. Frontend terpisah, penyimpanan riwayat di PostgreSQL, dan batas area depot masih dirancang.",
        "The early Armada backend implements a health check and location validation. The separate frontend, PostgreSQL trip history, and the depot geofence are planned."
      ),
      technicalDetail(
        bi("Koridor Halte (rancangan)", "Koridor Halte (design)"),
        "Rancangan: panduan aksesibilitas jalur tanpa tangga dan lift per pintu masuk; observasi terbit diurutkan menurut waktu pengamatan. Implementasi belum dimulai; target WCAG 2.2, pengujian direncanakan.",
        "Design: step-free path and elevator accessibility guide per entrance; published observations ordered by observation time. Implementation has not started; WCAG 2.2 target, testing planned."
      ),
      technicalDetail(
        bi(
          "SEO teknis, performa & repositori",
          "Technical SEO, performance & repositories"
        ),
        "Menerapkan SEO teknis pada portal melalui sitemap.xml, robots.txt, URL kanonis, JSON-LD, dan Open Graph.",
        "I implemented technical SEO on the portal using sitemap.xml, robots.txt, canonical URLs, JSON-LD, and Open Graph."
      ),
    ],
    tech: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui (@base-ui/react)",
      "Motion (motion/react)",
      "@google/model-viewer",
      "Go",
    ],
    caseStudyLinks: [
      {
        label: bi(
          "Studi Kasus: Koridor Armada (Dashboard Armada Bus)",
          "Case Study: Koridor Armada (Bus Fleet Dashboard)"
        ),
        href: "https://koridor.vercel.app/studi-kasus/koridor-armada",
      },
      {
        label: bi(
          "Studi Kasus: Koridor Halte (Panduan Akses Halte)",
          "Case Study: Koridor Halte (Station Access Guide)"
        ),
        href: "https://koridor.vercel.app/studi-kasus/koridor-halte",
      },
    ],
    repositoryLinks: [
      {
        label: bi(
          "Portal Utama (portofolio-transportasi-frontend)",
          "Main Portal (portofolio-transportasi-frontend)"
        ),
        href: "https://github.com/hadidwirsty/portofolio-transportasi-frontend",
      },
      {
        label: bi(
          "Koridor Armada Frontend (dashboard-armada-bus-frontend)",
          "Koridor Armada Frontend (dashboard-armada-bus-frontend)"
        ),
        href: "https://github.com/hadidwirsty/dashboard-armada-bus-frontend",
        note: bi("Dalam rancangan", "Planned"),
      },
      {
        label: bi(
          "Koridor Armada Backend (dashboard-armada-bus-backend)",
          "Koridor Armada Backend (dashboard-armada-bus-backend)"
        ),
        href: "https://github.com/hadidwirsty/dashboard-armada-bus-backend",
        note: bi("Tahap awal", "Early stage"),
      },
      {
        label: bi(
          "Koridor Halte Frontend (panduan-akses-halte-frontend)",
          "Koridor Halte Frontend (panduan-akses-halte-frontend)"
        ),
        href: "https://github.com/hadidwirsty/panduan-akses-halte-frontend",
        note: bi("Dalam rancangan", "Planned"),
      },
      {
        label: bi(
          "Koridor Halte Backend (panduan-akses-halte-backend)",
          "Koridor Halte Backend (panduan-akses-halte-backend)"
        ),
        href: "https://github.com/hadidwirsty/panduan-akses-halte-backend",
        note: bi("Dalam rancangan", "Planned"),
      },
    ],
    liveApp: {
      label: bi("Kunjungi Proyek", "Visit Project"),
      href: "https://koridor.vercel.app",
    },
  },
  {
    id: "hiblow-fleet",
    name: "HiBlow Fleet",
    period: bi("Sep 2026 – Sekarang", "Sep 2026 – Present"),
    company: bi(
      "Proyek Pribadi (Bisnis Keluarga)",
      "Personal Project (Family Business)"
    ),
    shortDescription: bi(
      "Aplikasi untuk mengelola perjalanan dan keuangan armada truk semen curah.",
      "An app for managing trips and finances for a bulk cement trucking fleet."
    ),
    description: bi(
      "Aplikasi web untuk operasional dan keuangan armada truk semen curah milik bisnis keluarga. Aplikasi ini menggantikan pencatatan manual perjalanan dan transaksi keuangan.",
      "A web app for managing a family-owned bulk cement trucking fleet. It replaced manual records for trips and financial transactions."
    ),
    role: bi(
      "Saya merancang dan membangun aplikasi full-stack ini untuk bisnis keluarga, dari logika keuangan dan basis data hingga dasbor operasional.",
      "I designed and built this full-stack app for my family’s business, from the financial logic and database to the operations dashboards."
    ),
    roleLabel: bi("Full-Stack Developer", "Full-Stack Developer"),
    technicalDetails: [
      technicalDetail(
        bi("Arsitektur aplikasi", "Application architecture"),
        "Membangun aplikasi dengan Next.js 16, React 19, React Server Components (RSC), dan Server Actions yang divalidasi dengan Zod.",
        "Built the app with Next.js 16, React 19, React Server Components (RSC), and Zod-validated Server Actions."
      ),
      technicalDetail(
        bi("Kalkulasi tarif dan keuangan", "Rates and financial calculations"),
        "Membuat modul terpisah dari antarmuka untuk menghitung ongkos angkutan dari entri tarif rute pabrik, mencatat potongan pajak, dan mengelola bagi hasil bulanan investor. Menambahkan pengujian otomatis dengan Vitest.",
        "Built modules independent of the UI to calculate freight charges from factory-route tariff entries, record tax withholding, and manage monthly investor profit sharing. Added automated testing with Vitest."
      ),
      technicalDetail(
        bi("Basis data dan hak akses", "Database and access control"),
        "Merancang skema basis data PostgreSQL dengan Drizzle ORM dan kontrol akses berbasis peran (RBAC) menggunakan Better-Auth untuk memisahkan akses pengelola dan investor.",
        "Designed PostgreSQL database schemas with Drizzle ORM and implemented role-based access control (RBAC) using Better-Auth to separate administrative and investor access."
      ),
      technicalDetail(
        bi("Dasbor operasional", "Operations dashboards"),
        "Mengembangkan dasbor keuangan dan pemantauan armada dengan Recharts untuk menampilkan tren pendapatan dan pengeluaran bulanan, serta pengingat masa berlaku uji KIR dan STNK.",
        "Built financial and fleet monitoring dashboards with Recharts to visualize monthly revenue and expenses, along with KIR vehicle inspection and STNK registration renewal reminders."
      ),
      technicalDetail(
        bi("Ekspor laporan", "Report exports"),
        "Menambahkan fitur ekspor laporan transaksi dalam format Excel (.xlsx) dan CSV untuk mendukung audit pembukuan dan rekonsiliasi bank.",
        "Added transaction report exports in Excel (.xlsx) and CSV formats to support accounting audits and bank reconciliation."
      ),
    ],
    tech: [
      "Next.js 16 (App Router)",
      "React 19 (RSC, Server Actions)",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "PostgreSQL",
      "Drizzle ORM",
      "Better-Auth",
      "Recharts",
      "TanStack Table",
      "Vitest",
      "Zod",
    ],
    liveApp: {
      label: bi("Buka Portal Produksi", "Open Production Portal"),
      href: "https://hiblow-fleet.vercel.app/login",
      note: bi(
        "Akses terbatas untuk operasional armada keluarga.",
        "Access is restricted to family fleet operations."
      ),
    },
    repositoryLinks: [
      {
        label: bi("Lihat repositori demo", "View demo repository"),
        href: "https://github.com/hadidwirsty/hiblow-fleet-demo",
      },
    ],
  },
  {
    id: "is-ware",
    name: "IS-WARE (Proof of Concept – PT KBI)",
    period: bi("Jul 2025 – Agu 2025", "Jul 2025 – Aug 2025"),
    company: bi(
      "PT Sigma Cipta Caraka (Klien: PT KBI – Grup Danareksa)",
      "PT Sigma Cipta Caraka (Client: PT KBI – Danareksa Group)"
    ),
    shortDescription: bi(
      "Purwarupa untuk menerbitkan dan mengelola resi gudang.",
      "A prototype for issuing and managing warehouse receipts."
    ),
    description: bi(
      "Purwarupa manajemen resi gudang untuk proposal teknis PT Kliring Berjangka Indonesia (Grup Danareksa). Alurnya mencakup penerbitan resi hingga verifikasi dokumen.",
      "A warehouse receipt prototype built for a technical proposal to PT Kliring Berjangka Indonesia. It covers receipt issuance through document verification."
    ),
    role: bi(
      "Saya mengembangkan fondasi frontend dan alur penerbitan resi gudang pada purwarupa untuk proposal teknis PT KBI.",
      "I built the frontend foundation and warehouse receipt issuance workflow of the prototype for PT KBI’s technical proposal."
    ),
    highlights: [
      {
        value: "2",
        label: bi(
          "minggu pengerjaan purwarupa",
          "weeks to deliver the prototype"
        ),
      },
    ],
    technicalDetails: [
      technicalDetail(
        bi("Penerbitan resi gudang", "Warehouse receipt issuance"),
        "Mengembangkan formulir draf resi bertahap dengan validasi input bobot, perhitungan nilai komoditas dan biaya penyimpanan, serta alur persetujuan dokumen.",
        "Built multi-step receipt draft forms with weight input validation, commodity value and storage fee calculations, and document approval workflows."
      ),
      technicalDetail(
        bi("Dokumen LPK dan asuransi", "Inspection and insurance documents"),
        "Membangun alur unggah, verifikasi, dan unduh dokumen LPK serta asuransi pada detail resi.",
        "Built workflows for uploading, verifying, and downloading inspection and insurance documents from the receipt detail view."
      ),
      technicalDetail(
        bi("Jejak audit", "Audit trail"),
        "Mengembangkan antarmuka riwayat status resi dan mengintegrasikan pencatatan aktivitas pengguna.",
        "Built the receipt status history interface and integrated user activity logging."
      ),
      technicalDetail(
        bi("Pengelolaan data master", "Master data management"),
        "Mengembangkan tabel, pencarian, dan paginasi untuk data gudang, komoditas, perusahaan asuransi, dan Lembaga Pemeriksa Kesesuaian (LPK).",
        "Built tables, search, and pagination for warehouses, commodities, insurers, and inspection agencies (LPK)."
      ),
      technicalDetail(
        bi("Tata letak dan navigasi", "Layout and navigation"),
        "Merancang tata letak aplikasi dan navigasi responsif berbasis Next.js 15 (App Router), Tailwind CSS v4, dan Radix UI (shadcn/ui).",
        "Designed responsive application layouts and navigation components using Next.js 15 (App Router), Tailwind CSS v4, and Radix UI (shadcn/ui)."
      ),
      technicalDetail(
        bi(
          "Integrasi API dan tampilan per peran",
          "API integration and role-based interfaces"
        ),
        "Menghubungkan frontend ke REST API dengan TanStack Query, memakai Zustand untuk state antarmuka, serta menyesuaikan navigasi dan tindakan pada alur resi untuk 5 peran pengguna.",
        "Connected the frontend to REST APIs with TanStack Query, used Zustand for UI state, and adapted navigation and receipt actions for 5 user roles."
      ),
    ],
    tech: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Radix UI",
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: "alisa",
    name: "Alisa 2.0 (Smart Contracting)",
    period: bi("Apr 2025 – Jul 2025", "Apr 2025 – Jul 2025"),
    company: bi(
      "PT Sigma Cipta Caraka (Klien: Infomedia Nusantara)",
      "PT Sigma Cipta Caraka (Client: Infomedia Nusantara)"
    ),
    shortDescription: bi(
      "Sistem untuk meninjau, mengelola, dan mengonfigurasi kontrak.",
      "A system for reviewing, managing, and configuring contracts."
    ),
    description: bi(
      "Portal pengelolaan kontrak untuk Infomedia Nusantara yang menyatukan peninjauan pesanan legal, pemantauan kontrak, dan pengaturan kontrak. Frontend-nya memuat modul dengan Module Federation.",
      "A contract management portal for Infomedia Nusantara with legal order reviews, contract monitoring, and contract configuration. Its frontend loads modules through Module Federation."
    ),
    role: bi(
      "Saya mengembangkan konfigurasi dan pemantauan kontrak pada Smart Contracting serta berkontribusi pada integrasi modul dan navigasi bersama di Host Shell.",
      "I developed contract configuration and monitoring features in Smart Contracting and contributed to module integration and shared navigation in the Host Shell."
    ),
    technicalDetails: [
      technicalDetail(
        bi("Pemantauan kontrak", "Contract monitoring"),
        "Mengembangkan header, filter, dan tabel untuk memantau kontrak aktif, kontrak yang segera berakhir, dan kemajuan kontrak.",
        "Developed headers, filters, and tables for active contracts, expiring contracts, and contract progress."
      ),
      technicalDetail(
        bi("Konfigurasi kontrak", "Contract configuration"),
        "Mengembangkan pengaturan tipe kontrak dan alur kerja, termasuk pengurutan tahapan dan peran persetujuan dengan seret-lepas.",
        "Developed contract type and workflow settings, including drag-and-drop ordering for stages and approval roles."
      ),
      technicalDetail(
        bi("Pratinjau template kontrak", "Contract template previews"),
        "Mengembangkan antarmuka untuk menampilkan pratinjau template kontrak yang dimuat dari layanan.",
        "Built an interface for previewing contract templates loaded from an API."
      ),
      technicalDetail(
        bi("Host Shell micro-frontend", "Micro-frontend Host Shell"),
        "Berkontribusi pada konfigurasi Module Federation dan perutean dengan TanStack Router. Mengembangkan header, sidebar, dan breadcrumb bersama di Host Shell.",
        "Contributed to Module Federation configuration and routing with TanStack Router. Developed the shared header, sidebar, and breadcrumbs in the Host Shell."
      ),
      technicalDetail(
        bi("Integrasi API konfigurasi", "Configuration API integration"),
        "Mengintegrasikan REST API konfigurasi kontrak menggunakan TanStack Query untuk pengambilan, perubahan, dan sinkronisasi data.",
        "Integrated contract configuration REST APIs with TanStack Query for fetching, updating, and synchronizing data."
      ),
    ],
    tech: [
      "React 19",
      "Vite",
      "Ant Design 5",
      "Module Federation",
      "TanStack Router",
      "TanStack Query",
      "Tailwind CSS",
      "Zustand",
    ],
  },
  {
    id: "wbs",
    name: "Whistleblowing System (WBS)",
    period: bi("Des 2025 – Agu 2026", "Dec 2025 – Aug 2026"),
    company: bi(
      "PT Sigma Cipta Caraka (Tim Pengelola WBS)",
      "PT Sigma Cipta Caraka (WBS Management Team)"
    ),
    shortDescription: bi(
      "Sistem internal untuk mencatat dan menelaah laporan dugaan pelanggaran.",
      "An internal system for logging and reviewing reports of suspected misconduct."
    ),
    description: bi(
      "Sistem internal bagi tim pengelola WBS Telkomsigma untuk mencatat dan menelaah laporan dugaan pelanggaran etika dan tata kelola.",
      "An internal system for Telkomsigma’s WBS team to register and review reports of suspected ethics and governance violations."
    ),
    role: bi(
      "Saya mengembangkan antarmuka pencatatan dan penelaahan kasus, menambahkan validasi tipe berkas, dan mengintegrasikan unggahan bukti dengan layanan pemindaian ClamAV.",
      "I developed report registration and case review interfaces, added file type validation, and integrated evidence uploads with the ClamAV scanning service."
    ),
    technicalDetails: [
      technicalDetail(
        bi("Dasbor pengaduan", "Reporting dashboards"),
        "Mengembangkan dasbor analitik pengaduan WBS menggunakan Recharts untuk menampilkan rasio kasus terbukti (concern ratio), distribusi status, klasifikasi identitas pelapor, dan kanal pelaporan.",
        "Built WBS analytics dashboards with Recharts to show substantiated case ratios (concern ratio), case status distributions, reporter identity categories, and reporting channel breakdowns."
      ),
      technicalDetail(
        bi("Penelaahan kasus", "Case review"),
        "Mengembangkan antarmuka validasi, verifikasi, dan pemeriksaan kasus dengan TanStack Table. Mengerjakan menu Pengaduan Publik di dashboard pengelola untuk meninjau laporan yang masuk dari kanal publik.",
        "Built case validation, verification, and investigation interfaces with TanStack Table. Worked on the dashboard’s Public Reports section, where staff review reports received through public channels."
      ),
      technicalDetail(
        bi("Pencatatan laporan", "Report registration"),
        "Mengembangkan formulir internal pencatatan pengaduan dengan opsi sumber Email, Telepon, Surat, Web, dan Lainnya, serta isian detail kejadian dan lampiran bukti.",
        "Built an internal report registration form with source options for email, phone, letter, web, and other sources, plus fields for incident details and evidence attachments."
      ),
      technicalDetail(
        bi("Keamanan unggahan bukti", "Evidence upload security"),
        "Menambahkan validasi tipe berkas di frontend melalui pemeriksaan tanda tangan biner (magic bytes) dan mengintegrasikan formulir unggahan bukti dengan layanan pemindaian ClamAV.",
        "Added client-side file type validation using file signatures (magic bytes) and integrated the evidence upload form with the ClamAV scanning service."
      ),
      technicalDetail(
        bi("Kuesioner dan hak akses", "Questionnaires and access control"),
        "Mengintegrasikan dukungan multibahasa dengan i18next dan konfigurasi kuesioner. Menyesuaikan navigasi dan akses menu frontend berdasarkan izin pengguna.",
        "Integrated i18next and configurable questionnaires. Updated frontend navigation and menu access based on user permissions."
      ),
    ],
    tech: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "shadcn/ui",
      "TanStack Query",
      "TanStack Table",
      "Recharts",
      "React Hook Form",
      "Zod",
      "Zustand",
      "i18next",
    ],
  },
  {
    id: "monara",
    name: "MONARA 2.0 (Monitoring Natal-Tahun Baru dan Ramadan)",
    period: bi("Feb–Mar 2025 dan Des 2025", "Feb–Mar 2025 and Dec 2025"),
    company: bi(
      "PT Sigma Cipta Caraka (Tim Service Desk & Operasional Layanan TI)",
      "PT Sigma Cipta Caraka (Service Desk & IT Operations Team)"
    ),
    shortDescription: bi(
      "Dasbor pemantauan tiket layanan TI selama Ramadan, Natal, dan Tahun Baru.",
      "A dashboard for tracking IT service tickets during Ramadan, Christmas, and New Year."
    ),
    description: bi(
      "Aplikasi web terpusat yang digunakan untuk memantau status tiket layanan TI sekitar 40 penyedia layanan selama periode siaga Ramadan, Natal, dan Tahun Baru, dengan pembaruan data berkala.",
      "A centralized web app used to monitor IT service tickets across around 40 service providers during Ramadan, Christmas, and New Year standby operations, with periodic data refreshes."
    ),
    role: bi(
      "Saya mengembangkan fitur dasbor tiket, pencatatan kendala, dan data operasional pada Februari–Maret 2025, lalu memelihara antarmuka pada Desember 2025.",
      "I developed ticket dashboard, issue reporting, and operations data features in February–March 2025, then maintained the frontend in December 2025."
    ),
    highlights: [
      {
        value: "~40",
        label: bi(
          "penyedia layanan dipantau saat siaga",
          "service providers monitored during standby"
        ),
      },
    ],
    technicalDetails: [
      technicalDetail(
        bi("Dasbor tiket", "Ticket dashboards"),
        "Mengembangkan tampilan saat data kosong pada kartu pemantauan dan grafik Recharts.",
        "Built empty-data states for monitoring cards and Recharts visualizations."
      ),
      technicalDetail(
        bi("Pencatatan kendala layanan", "Service issue reporting"),
        "Mengembangkan formulir pencatatan kendala layanan dengan fitur unggah berkas bukti penanganan menggunakan multipart/form-data.",
        "Built service issue reporting forms with support for uploading resolution evidence using multipart/form-data."
      ),
      technicalDetail(
        bi(
          "Data operasional dan riwayat tiket",
          "Operations data and ticket history"
        ),
        "Membangun modul data master untuk penyedia layanan, kategori tiket, dan jadwal shift, serta dialog riwayat penanganan tiket.",
        "Built master data screens for service providers, ticket categories, and shift schedules, as well as ticket resolution history dialogs."
      ),
      technicalDetail(
        bi("Validasi jadwal shift", "Shift schedule validation"),
        "Membangun validasi jadwal shift berdasarkan waktu lokal agar status petugas yang sedang bertugas ditampilkan secara akurat.",
        "Built shift schedule validation using local time to accurately identify on-duty staff."
      ),
      technicalDetail(
        bi("Integrasi API dan hak akses", "API integration and access control"),
        "Mengintegrasikan REST API dengan TanStack Query dan Zustand serta mengelola kontrol akses berbasis peran (RBAC).",
        "Integrated REST APIs with TanStack Query and Zustand while maintaining role-based access control (RBAC)."
      ),
    ],
    tech: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "Recharts",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: "info-tender",
    name: "Info Tender (LPSE & SiRUP)",
    period: bi(
      "Jan–Jul 2025 dan Jul–Agu 2026",
      "Jan–Jul 2025 and Jul–Aug 2026"
    ),
    company: bi(
      "PT Sigma Cipta Caraka (Tim Sales Support & Presales)",
      "PT Sigma Cipta Caraka (Sales Support & Presales Team)"
    ),
    shortDescription: bi(
      "Aplikasi untuk mencari dan membandingkan tender pemerintah dari LPSE dan SiRUP.",
      "An app for finding and comparing government tenders from LPSE and SiRUP."
    ),
    description: bi(
      "Aplikasi yang menghimpun data LPSE dan SiRUP agar tim Sales Support dan Presales dapat mencari peluang tender TI dan membandingkannya dengan rencana pengadaan.",
      "A public procurement app that combines LPSE and SiRUP data to help Sales Support and Presales teams find IT tenders and compare them with procurement plans."
    ),
    role: bi(
      "Pada 2025, saya mengembangkan antarmuka pemantauan tender LPSE. Pada Juli–Agustus 2026, saya menambahkan katalog SiRUP, dasbor analitik, perbandingan tender, dan pengaturan pengambilan data.",
      "In 2025, I developed the LPSE tender monitoring interface. In July–August 2026, I added the SiRUP catalog, analytics dashboards, tender comparisons, and data collection settings."
    ),
    technicalDetails: [
      technicalDetail(
        bi("Katalog tender", "Tender catalogs"),
        "Mengembangkan katalog tender LPSE dan rencana pengadaan SiRUP dengan filter pencarian terstruktur dan tabel interaktif menggunakan TanStack Table.",
        "Built LPSE tender and SiRUP procurement plan catalogs with structured search filters and interactive tables using TanStack Table."
      ),
      technicalDetail(
        bi("Analitik pengadaan", "Procurement analytics"),
        "Membuat dasbor analitik untuk memvisualisasikan pagu anggaran dan jumlah tender pemerintah menggunakan Recharts.",
        "Built Recharts dashboards to visualize government procurement budgets and tender counts."
      ),
      technicalDetail(
        bi("Perbandingan tender", "Tender comparison"),
        "Membangun tampilan hasil perbandingan paket SiRUP dan tender LPSE dari API, termasuk kode RUP yang dapat ditinjau secara berdampingan.",
        "Built a side-by-side view of SiRUP plans and LPSE tenders using API results, including RUP codes for review."
      ),
      technicalDetail(
        bi("Konfigurasi pengambilan data", "Data collection settings"),
        "Mengembangkan pengaturan kata kunci pencarian dan kode KBLI untuk pengambilan data melalui REST API serta pelacak durasi kunjungan berbasis rute.",
        "Built REST API-backed settings for search keywords and KBLI codes, and a route-based dwell tracker."
      ),
      technicalDetail(
        bi("Integrasi API dan hak akses", "API integration and access control"),
        "Mengintegrasikan REST API dengan TanStack Query dan Zustand serta memelihara antarmuka manajemen pengguna dan pembatasan rute berdasarkan peran.",
        "Integrated REST APIs with TanStack Query and Zustand and maintained user-management screens and role-based route checks."
      ),
    ],
    tech: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "Recharts",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: "imaps",
    name: "IMAPS (BPJS Kesehatan)",
    period: bi("Nov 2024 – Jan 2025", "Nov 2024 – Jan 2025"),
    company: bi(
      "PT Sigma Cipta Caraka (Klien: BPJS Kesehatan)",
      "PT Sigma Cipta Caraka (Client: BPJS Kesehatan)"
    ),
    shortDescription: bi(
      "Aplikasi manajemen aset tetap untuk BPJS Kesehatan.",
      "A fixed asset management app for BPJS Kesehatan."
    ),
    description: bi(
      "Integrated Management Asset and Procurement System — aplikasi pengelolaan aset tetap bagi kantor cabang BPJS Kesehatan di berbagai wilayah dan mendukung berbagai satuan kerja pengelola aset.",
      "Integrated Management Asset and Procurement System — a fixed-asset management application for BPJS Kesehatan branch offices across regions, supporting multiple organizational units responsible for asset management."
    ),
    role: bi(
      "Saya mengembangkan antarmuka inventaris, persetujuan aset, dan manajemen pengguna menggunakan Angular 18 dan NG-ZORRO.",
      "I built interfaces for asset inventory, asset approvals, and user management using Angular 18 and NG-ZORRO."
    ),
    technicalDetails: [
      technicalDetail(
        bi("Persetujuan aset", "Asset approvals"),
        "Mengembangkan antarmuka modul persetujuan bertingkat (Approval Asset) dengan navigasi beberapa tab untuk usulan aset baru, perubahan nilai, mutasi, dan penghapusan.",
        "Developed multi-stage fixed asset approval modules with multi-tab navigation supporting new asset entries, value adjustments, transfers, and disposal proposals."
      ),
      technicalDetail(
        bi("Inventaris aset tetap", "Fixed asset inventory"),
        "Mengembangkan daftar dan detail inventaris aset tetap dengan filter satuan kerja, paginasi di sisi server, dan format mata uang rupiah.",
        "Built fixed-asset inventory listings and detail views with organization-unit filters, server-side pagination, and Indonesian rupiah formatting."
      ),
      technicalDetail(
        bi("Usulan penghapusan", "Disposal proposals"),
        "Memperbarui formulir dan pengelompokan usulan penghapusan aset serta memelihara tampilan detail finalisasi.",
        "Updated asset disposal proposal forms and grouping, and maintained the finalization detail view."
      ),
      technicalDetail(
        bi("Manajemen pengguna", "User management"),
        "Mengembangkan antarmuka daftar pengguna dan peran serta formulir penambahan pengguna.",
        "Built user and role listings and the add-user form."
      ),
      technicalDetail(
        bi("Integrasi API dan keamanan", "API integration and security"),
        "Mengintegrasikan REST API dengan tipe data yang terdefinisi dan mengonfigurasi header keamanan anti-clickjacking (X-Frame-Options: SAMEORIGIN).",
        "Integrated type-safe REST APIs and configured anti-clickjacking security headers (X-Frame-Options: SAMEORIGIN)."
      ),
    ],
    tech: [
      "Angular 18",
      "NG-ZORRO",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
      "RxJS",
    ],
  },
  {
    id: "cis",
    publicRef: "enterprise-web-maintenance-operations",
    name: "Enterprise Web Applications Maintenance & Operations Portal",
    period: bi("Mar 2026 – Sep 2026", "Mar 2026 – Sep 2026"),
    company: bi("Telkomsigma", "Telkomsigma"),
    shortDescription: bi(
      "Pemeliharaan antarmuka dan keamanan dua aplikasi web perusahaan.",
      "Frontend and security maintenance for two enterprise web applications."
    ),
    description: bi(
      "Pemeliharaan frontend dan penyesuaian keamanan pada dua aplikasi web enterprise berbasis Vue dan Nuxt: aplikasi pengadaan (Nuxt 3) serta portal kemitraan (Nuxt 2).",
      "Frontend maintenance and security updates across two Vue and Nuxt enterprise web applications: a procurement application (Nuxt 3) and a partner portal (Nuxt 2)."
    ),
    role: bi(
      "Saya memperbaiki alur pengadaan, sanitasi data, dan kompatibilitas SSR Node.js 22 pada aplikasi pengadaan, serta menyesuaikan header keamanan dan validasi tujuan pengalihan login pada portal kemitraan.",
      "I improved procurement workflows, data sanitization, and Node.js 22 SSR compatibility in the procurement application, and updated security headers and login redirect validation in the partner portal."
    ),
    technicalDetails: [
      technicalDetail(
        bi(
          "Sanitasi data dan CSP (aplikasi pengadaan)",
          "Data sanitization and CSP (procurement app)"
        ),
        "Mengembangkan composable sanitasi data (useSanitize dan useSvgSanitizer) untuk input teks, parameter URL, dan markup SVG kode QR, serta menyesuaikan Content Security Policy (CSP) pada aplikasi pengadaan untuk memitigasi risiko XSS.",
        "Built data sanitization composables (useSanitize and useSvgSanitizer) for text inputs, URL parameters, and QR code SVG markup, and adjusted Content Security Policy (CSP) settings in the procurement application to mitigate XSS risks."
      ),
      technicalDetail(
        bi(
          "Header keamanan dan pengalihan login (portal kemitraan)",
          "Security headers and login redirects (partner portal)"
        ),
        "Menyesuaikan header keamanan HTTP (termasuk konfigurasi CSP) serta memvalidasi tujuan pengalihan login pada portal kemitraan untuk mencegah pengalihan ke domain tidak sah (Open Redirect).",
        "Updated HTTP security headers (including CSP configuration) and validated login redirect destinations in the partner portal to prevent unauthorized domain redirects (Open Redirect)."
      ),
      technicalDetail(
        bi(
          "Kompatibilitas SSR Node.js 22 (aplikasi pengadaan)",
          "Node.js 22 SSR compatibility (procurement app)"
        ),
        "Membangun pelindung kompatibilitas Server-Side Rendering (SSR), termasuk mock aman untuk objek peramban (localStorage) dan pembungkus ClientOnly, guna menjaga stabilitas SSR aplikasi pengadaan di lingkungan Node.js 22.",
        "Built Server-Side Rendering (SSR) compatibility guards, including safe browser API mocks (localStorage) and ClientOnly wrappers, to maintain SSR stability for the procurement application in Node.js 22 environments."
      ),
      technicalDetail(
        bi(
          "Penguraian ID pesanan pembelian (aplikasi pengadaan)",
          "Purchase order ID parsing (procurement app)"
        ),
        "Memperbaiki penguraian ID Purchase Order (PO) dari parameter URL dan mengisolasi state formulir pada aplikasi pengadaan untuk mencegah data transaksi satu formulir menimpa formulir lainnya.",
        "Fixed Purchase Order (PO) ID parsing from URL parameters and isolated form state in the procurement application to prevent transaction data from one form from overwriting another."
      ),
      technicalDetail(
        bi(
          "Konsistensi API dan tabel transaksi (aplikasi pengadaan)",
          "API consistency and transaction tables (procurement app)"
        ),
        "Menyeragamkan konfigurasi klien REST API publik (BASE_URL_PUBLIC) serta memperbaiki paginasi dan filter pencarian pada tabel transaksi aplikasi pengadaan.",
        "Standardized public REST API client configuration (BASE_URL_PUBLIC) and improved pagination and search filters in procurement transaction tables."
      ),
    ],
    tech: [
      "Vue.js",
      "Nuxt 2",
      "Nuxt 3",
      "JavaScript",
      "Tailwind CSS",
      "Pinia",
      "Content Security Policy",
      "Node 22 SSR",
      "REST API",
    ],
  },
  {
    id: "pis-mars",
    name: "PIS MARS (Pertamina International Shipping)",
    period: bi("Mei 2026 – Jun 2026", "May 2026 – Jun 2026"),
    company: bi(
      "PT Sigma Cipta Caraka (Klien: PT Pertamina International Shipping)",
      "PT Sigma Cipta Caraka (Client: PT Pertamina International Shipping)"
    ),
    shortDescription: bi(
      "Portal dan sistem manajemen konten untuk Pertamina International Shipping.",
      "A web portal and content management system for Pertamina International Shipping."
    ),
    description: bi(
      "Portal dan sistem manajemen konten untuk Pertamina International Shipping, dengan publikasi berita, arsip dokumen, formulir interaktif, dan Single Sign-On.",
      "An enterprise portal and CMS for Pertamina International Shipping with news publishing, document archives, interactive forms, and single sign-on."
    ),
    role: bi(
      "Saya mengembangkan dan memelihara antarmuka portal dan CMS, menstandarkan pustaka komponen, serta memelihara konfigurasi kontainer Docker.",
      "I developed and maintained the portal and CMS interfaces, standardized the component library, and maintained Docker container configuration."
    ),
    technicalDetails: [
      technicalDetail(
        bi("Standardisasi komponen Blazor", "Blazor component standardization"),
        "Menstandarkan komponen dan kontrak parameter Blazor (termasuk pustaka Oktaf.UI.Components, form builder, dan portal terkait), meliputi pewarisan kelas dasar, penanganan siklus hidup (OnParametersSetAsync), dan keamanan tipe referensi nullable.",
        "Standardized Blazor component and parameter contracts (including Oktaf.UI.Components, form builder, and related portal modules), covering base class inheritance, lifecycle handling (OnParametersSetAsync), and nullable reference type safety."
      ),
      technicalDetail(
        bi("Pembuat formulir dan editor CMS", "Form builder and CMS editor"),
        "Memperbaiki modul Form Builder dan editor CMS dengan menangani deserialisasi parameter null secara aman, mengatasi kegagalan serialisasi komponen, serta mengoptimalkan editor CMS.",
        "Improved the Form Builder and CMS editor by safely handling null parameter deserialization, resolving component serialization crashes, and optimizing the CMS editor."
      ),
      technicalDetail(
        bi(
          "Formulir dan navigasi bertingkat",
          "Forms and multi-level navigation"
        ),
        "Memperbarui komponen formulir dan navigasi bertingkat (StickyMenu) dengan indikator langkah, pemisah arah navigasi, serta jarak antarelemen input yang konsisten (InputTextArea, LOV, FbDatePicker, UploadFile).",
        "Updated structured forms and multi-level navigation (StickyMenu) with step indicators, breadcrumb separators, and consistent input spacing (InputTextArea, LOV, FbDatePicker, UploadFile)."
      ),
      technicalDetail(
        bi("Simulasi autentikasi lokal", "Local authentication simulation"),
        "Mengintegrasikan simulasi autentikasi untuk pengembangan lokal pada enam layanan ASP.NET Core agar sesi dan peran pengembangan dapat diuji secara lokal tanpa server SSO eksternal.",
        "Integrated authentication simulation for local development across six ASP.NET Core services so development sessions and roles can be tested locally without an external SSO server."
      ),
      technicalDetail(
        bi(
          "Konfigurasi Docker dan layanan",
          "Docker and service configuration"
        ),
        "Memelihara konfigurasi Docker untuk beberapa layanan dan integrasi API microservices, termasuk healthcheck melalui alamat loopback serta sinkronisasi variabel lingkungan basis data lokal.",
        "Maintained multi-service Docker configurations and microservice API integration, including loopback-based health checks and local database environment variable synchronization."
      ),
    ],
    tech: [
      ".NET 8",
      "C#",
      "Blazor Server",
      "ASP.NET Core",
      "Oktaf.UI",
      "Blazorise",
      "Tailwind CSS",
      "SignalR",
      "OpenID Connect",
      "Docker",
      "Microservices",
    ],
  },
  {
    id: "caterine-cm",
    name: "Caterine (Change Management)",
    period: bi("Agu 2025 – Apr 2026", "Aug 2025 – Apr 2026"),
    company: bi(
      "PT Sigma Cipta Caraka (Tim ITSM Platform)",
      "PT Sigma Cipta Caraka (ITSM Platform Team)"
    ),
    shortDescription: bi(
      "Aplikasi untuk mengelola dan meninjau permintaan perubahan layanan TI.",
      "An app for managing and reviewing IT service change requests."
    ),
    description: bi(
      "Aplikasi manajemen layanan TI untuk permintaan perubahan sistem, peninjauan oleh Change Advisory Board (CAB), dan verifikasi dokumen risiko.",
      "An IT service management app for change requests, Change Advisory Board (CAB) reviews, and risk document checks."
    ),
    role: bi(
      "Saya memelihara frontend Change Management dan mengembangkan alur penambahan, penugasan ulang, penghapusan, dan pengambilalihan peninjauan CAB.",
      "I maintained the Change Management frontend and built workflows to add CAB reviewers, reassign or remove them, and take over reviews."
    ),
    highlights: [
      {
        value: "37",
        label: bi(
          "jenis dokumen justifikasi dalam matriks",
          "justification document types in the matrix"
        ),
      },
    ],
    technicalDetails: [
      technicalDetail(
        bi("Persetujuan perubahan", "Change approvals"),
        "Mengembangkan antarmuka Change Advisory Board (CAB) untuk menambah, menugaskan ulang, dan menghapus peninjau, serta mengambil alih peninjauan pada tiket Change Request.",
        "Built Change Advisory Board (CAB) interfaces for adding, reassigning, and removing reviewers and taking over reviews on change requests."
      ),
      technicalDetail(
        bi("Validasi dokumen risiko", "Risk document validation"),
        "Mengembangkan alur matriks untuk 37 jenis dokumen justifikasi. Daftar dokumen tiap tiket dimuat dari API. Antarmuka menangani pratinjau dan unggahan sementara, dengan batas 10 MB per berkas dan 10 MB total.",
        "Built a justification matrix workflow covering 37 document types. Each ticket loads its document requirements from the API. The interface supports previews and temporary uploads, with a 10 MB limit per file and 10 MB total."
      ),
      technicalDetail(
        bi("Pengelolaan dan filter tiket", "Ticket management and filters"),
        "Memelihara antarmuka penugasan teknis dan mempertahankan filter lanjutan saat pengguna kembali ke daftar tiket.",
        "Maintained technical task assignment screens and restored advanced filters when users returned to the ticket list."
      ),
      technicalDetail(
        bi("Hak akses Change Coordinator", "Change Coordinator permissions"),
        "Menyesuaikan visibilitas aksi dan validasi formulir di antarmuka untuk peran Change Coordinator.",
        "Updated action visibility and form validation for the Change Coordinator role."
      ),
      technicalDetail(
        bi(
          "Integrasi API dan sinkronisasi draf",
          "API integration and draft syncing"
        ),
        "Mengintegrasikan REST API dengan Pinia dan menangani perubahan dokumen sementara pada draf di sisi klien.",
        "Integrated REST APIs with Pinia and handled pending document changes in client-side drafts."
      ),
    ],
    tech: [
      "Vue 3 (Composition API)",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Pinia",
      "Vee-Validate",
      "Yup",
      "Headless UI",
      "REST API",
    ],
  },
  {
    id: "cart",
    name: "CART (Continuous Automated Red Teaming)",
    period: bi("Jan 2025 – Feb 2025", "Jan 2025 – Feb 2025"),
    company: bi(
      "PT Sigma Cipta Caraka (Tim Cyber Security)",
      "PT Sigma Cipta Caraka (Cyber Security Team)"
    ),
    shortDescription: bi(
      "Aplikasi untuk memantau aset digital dan tindak lanjut temuan keamanan siber.",
      "An app for monitoring digital assets and tracking how security findings are addressed."
    ),
    description: bi(
      "Aplikasi Continuous Automated Red Teaming dan Attack Surface Management untuk memantau kerentanan aset digital, kebocoran kredensial, dan tindak lanjut perbaikan.",
      "A Continuous Automated Red Teaming and Attack Surface Management app for tracking digital asset vulnerabilities, credential leaks, and remediation."
    ),
    role: bi(
      "Saya memelihara antarmuka konfigurasi paket, pengelolaan domain klien, dan dialog template pemindaian.",
      "I maintained package settings, client domain management, and scan template dialogs."
    ),
    technicalDetails: [
      technicalDetail(
        bi("Konfigurasi paket audit", "Audit package settings"),
        "Memelihara dan menyempurnakan antarmuka modul Packages (CRUD paket audit pemindaian, kuota, periode, dan profil konfigurasi).",
        "Maintained and enhanced Packages module interfaces (security scan package management, quotas, periods, and configuration profiles)."
      ),
      technicalDetail(
        bi("Validasi formulir", "Form validation"),
        "Mengimplementasikan formulir dengan validasi skema menggunakan Vee-Validate dan Yup dengan manajemen state Pinia.",
        "Implemented schema-validated forms using Vee-Validate and Yup backed by Pinia state management."
      ),
      technicalDetail(
        bi("Pengelolaan domain klien", "Client domain management"),
        "Memelihara antarmuka pengelolaan domain klien, termasuk dialog penyuntingan dan tampilan detail.",
        "Maintained client domain management interfaces, including edit dialogs and detail views."
      ),
      technicalDetail(
        bi("Dialog template pemindaian", "Scan template dialogs"),
        "Memperbaiki dialog untuk menambah, melihat detail, mengedit, dan menghapus template pemindaian.",
        "Fixed dialogs for creating, viewing, editing, and deleting scan templates."
      ),
      technicalDetail(
        bi("Konsistensi desain", "Design consistency"),
        "Menjaga konsistensi sistem desain melalui standardisasi palet warna Tailwind CSS dan tata letak responsif.",
        "Maintained a consistent design system by standardizing Tailwind CSS color palettes and responsive layouts."
      ),
    ],
    tech: [
      "Nuxt 3",
      "Vue.js",
      "TypeScript",
      "Tailwind CSS",
      "Headless UI",
      "Pinia",
      "Vee-Validate",
      "Yup",
    ],
  },
  {
    id: "netmonk",
    name: "Netmonk Analytics",
    period: bi("Magang 2023 · Skripsi 2024", "Internship 2023 · Thesis 2024"),
    company: bi(
      "PT Telkom Indonesia – Netmonk",
      "PT Telkom Indonesia – Netmonk"
    ),
    shortDescription: bi(
      "Magang 2023: antarmuka pemantauan pesanan layanan. Skripsi 2024: pengembangan backend dan penyesuaian kecil antarmuka.",
      "2023 internship: order-tracking frontend. 2024 thesis: backend development and minor frontend adjustments."
    ),
    description: bi(
      "Purwarupa pemantauan pesanan layanan yang dimulai saat magang di Telkom Indonesia pada 2023. Versi skripsi UGM pada 2024 mempertahankan alur pemantauan, mencakup pesanan NCX dan Scone, serta menggunakan backend yang saya kembangkan sendiri untuk penelitian akses dasbor Metabase.",
      "A service order-tracking prototype started during my 2023 internship at Telkom Indonesia. The 2024 UGM thesis version kept the tracking workflow, supported NCX and Scone orders, and used a backend I built to study access to Metabase dashboards."
    ),
    role: bi(
      `${netmonkInternship.id} ${netmonkThesis.id}`,
      `${netmonkInternship.en} ${netmonkThesis.en}`
    ),
    highlights: [
      {
        value: "7",
        label: bi(
          "opsi divisi regional (TREG)",
          "regional filter options (TREG)"
        ),
      },
      { value: "40+", label: bi("opsi wilayah Witel", "Witel filter options") },
    ],
    technicalDetails: [
      technicalDetail(
        bi("Pelacakan pesanan layanan", "Service order tracking"),
        "Purwarupa versi skripsi memuat daftar pesanan NCX dan Scone. Filter wilayah menyediakan 7 pilihan TREG dan lebih dari 40 pilihan Witel.",
        "The thesis prototype shows NCX and Scone order lists. Its regional filters offer 7 TREG options and more than 40 Witel options."
      ),
      technicalDetail(
        bi("Akses dasbor Metabase", "Metabase dashboard access"),
        "Untuk skripsi UGM pada 2024, merancang pengamanan akses dasbor Metabase tertanam dengan JWT bertanda tangan yang berlaku selama 10 menit.",
        "For my 2024 undergraduate thesis at UGM, I designed secure access to embedded Metabase dashboards using signed JWTs with a 10-minute lifetime."
      ),
      technicalDetail(
        bi("Autentikasi dual-token", "Dual-token authentication"),
        "Pada versi skripsi, mengimplementasikan autentikasi dengan access token dan refresh token, serta memperbarui access token di latar belakang menggunakan RTK Query.",
        "In the thesis version, I implemented access and refresh tokens and used RTK Query to renew access tokens in the background."
      ),
      technicalDetail(
        bi(
          "Integrasi backend dan hak akses",
          "Backend integration and access control"
        ),
        "Untuk versi skripsi, membangun REST API Express.js dengan MongoDB dan Mongoose, menerapkan kontrol akses berbasis peran, dan menghubungkan antarmuka ke API tersebut.",
        "For the thesis version, I built an Express.js REST API backed by MongoDB and Mongoose, implemented role-based access control, and connected the frontend to the API."
      ),
      technicalDetail(
        bi("Pemeliharaan setelah magang", "Post-internship maintenance"),
        "Memelihara keandalan repositori pada pembaruan pascamagang (2026) melalui modernisasi build toolchain ke Vite 6 dan remediasi kerentanan dependensi.",
        "Maintained repository reliability during post-internship maintenance (2026) by modernizing build toolchains to Vite 6 and remediating dependency vulnerabilities."
      ),
    ],
    tech: [
      "React",
      "Redux Toolkit",
      "RTK Query",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Metabase BI",
      "JSON Web Token (JWT)",
    ],
    liveApp: {
      label: bi("Buka Portal Netmonk", "Open Netmonk Portal"),
      href: "https://web-analytics.netmonk.id/login",
      note: bi(
        "Portal produksi Telkom Indonesia. Akses memerlukan akun.",
        "Telkom Indonesia’s production portal. An account is required."
      ),
    },
  },
]
