import type { Lang } from "@/lib/language-context"

export type Bi = Record<Lang, string>

export function bi(id: string, en: string): Bi {
  return { id, en }
}

export const profile = {
  name: "Muhammad Hadid Wiransetyo",
  initials: "MHW",
  photo: "/images/profile.jpg",
  avatar: "/images/pixel-art-avatar-chibi-suit-portrait.png",
  cvFile: bi(
    "/cv/Muhammad-Hadid-Wiransetyo-CV-2026-ID.pdf",
    "/cv/Muhammad-Hadid-Wiransetyo-CV-2026.pdf"
  ),
  portfolioHighlightsFile: bi(
    "/cv/Muhammad-Hadid-Wiransetyo-Portfolio-Highlights-2026-ID.pdf",
    "/cv/Muhammad-Hadid-Wiransetyo-Portfolio-Highlights-2026.pdf"
  ),
  portfolioFile: bi(
    "/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026-ID.pdf",
    "/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026.pdf"
  ),
  location: bi("Semarang, Indonesia", "Semarang, Indonesia"),
  role: bi("Frontend Engineer", "Frontend Engineer"),
  tagline: bi(
    "Saya membangun dashboard operasional dan alur persetujuan dengan React, Next.js, dan TypeScript.",
    "I build operational dashboards and approval workflows with React, Next.js, and TypeScript."
  ),
  availability: bi(
    "Saya mencari posisi Frontend Engineer dan terbuka untuk peluang sebagai Full-Stack Engineer, termasuk di Jakarta.",
    "I am seeking frontend engineering roles and am open to full-stack opportunities, including in Jakarta."
  ),
  summary: bi(
    "Saya seorang Frontend Engineer lulusan Ilmu Komputer UGM dengan predikat Pujian (Cum Laude) dan IPK 3,74/4,00. Saya memiliki 2 tahun pengalaman profesional di Telkomsigma dan 1 tahun pengalaman magang di Telkom Indonesia. Fokus saya adalah mengembangkan dashboard operasional dan alur persetujuan menggunakan TypeScript, React, dan Next.js.",
    "I am a frontend engineer and UGM Computer Science graduate (Cum Laude, GPA 3.74/4.00) with 2 years of professional experience at Telkomsigma and a 1-year internship at Telkom Indonesia. I build operational dashboards and approval workflows with TypeScript, React, and Next.js."
  ),
  email: "m.hadid.2001@gmail.com",
  linkedin: {
    label: "linkedin.com/in/hadidwirsty",
    href: "https://linkedin.com/in/hadidwirsty",
  },
  github: {
    label: "github.com/hadidwirsty",
    href: "https://github.com/hadidwirsty",
  },
  website: {
    label: "hadidwirsty.vercel.app",
    href: "https://hadidwirsty.vercel.app",
  },
  instagram: {
    label: "@hadidwirsty",
    href: "https://www.instagram.com/hadidwirsty/",
  },
  threads: {
    label: "@hadidwirsty",
    href: "https://www.threads.com/@hadidwirsty",
  },
  strava: {
    label: "hadidwirsty",
    href: "https://www.strava.com/athletes/hadidwirsty",
  },
  youtube: {
    label: "Hadid Wirsty",
    href: "https://www.youtube.com/@hadidwirsty",
  },
  metrics: [
    {
      value: "2",
      label: bi(
        "Tahun Pengalaman Profesional",
        "Years of Professional Experience"
      ),
      description: bi("Telkomsigma", "Telkomsigma"),
    },
    {
      value: "10",
      label: bi("Proyek yang saya kerjakan", "Projects I worked on"),
      description: bi("Telkomsigma", "Telkomsigma"),
    },
    {
      value: bi("3,74", "3.74"),
      subvalue: bi("/ 4,00", "/ 4.00"),
      label: bi("IPK Ilmu Komputer UGM", "UGM Computer Science GPA"),
      description: bi(
        "Sarjana Ilmu Komputer (S.Kom.)",
        "B.Sc. in Computer Science"
      ),
    },
    {
      value: "1",
      label: bi("Tahun Magang", "Year of Internship Experience"),
      description: bi("Telkom Indonesia", "Telkom Indonesia"),
    },
  ],
}

export const nav = {
  home: bi("Beranda", "Home"),
  about: bi("Tentang", "About"),
  experience: bi("Pengalaman", "Experience"),
  projects: bi("Proyek", "Projects"),
  skills: bi("Keahlian", "Skills"),
  education: bi("Pendidikan", "Education"),
  certifications: bi("Sertifikasi", "Certifications"),
  achievements: bi("Prestasi & Kepemimpinan", "Achievements & Leadership"),
  contact: bi("Kontak", "Contact"),
}

export const ui = {
  downloadCv: bi("Unduh CV", "Download CV"),
  downloadHighlights: bi(
    "Portofolio Ringkas (5 hlm.)",
    "Portfolio Highlights (5 pages)"
  ),
  downloadPortfolio: bi(
    "Portofolio Lengkap (15 hlm.)",
    "Full Portfolio (15 pages)"
  ),
  viewPortfolio: bi("Lihat Portofolio", "View Portfolio"),
  viewStack: bi("Lihat Teknologi dan Keahlian", "View Tech Stack and Skills"),
  contactMe: bi("Hubungi Saya", "Contact Me"),
  contactPrompt: bi("Mari berdiskusi.", "Let’s connect."),
  present: bi("Sekarang", "Present"),
  keyProjects: bi("Proyek Terkait", "Related Projects"),
  viewProject: bi("Lihat Detail", "View Details"),
  experienceDialog: {
    viewDetails: bi("Lihat detail", "View details"),
    close: bi("Tutup", "Close"),
    initiativesAndContributions: bi(
      "Inisiatif dan kontribusi",
      "Initiatives and contributions"
    ),
    contributions: bi("Kontribusi", "Contributions"),
    expandAll: bi("Buka semua", "Expand all"),
    collapseAll: bi("Tutup semua", "Collapse all"),
    viewInPortfolio: bi("Lihat di Portofolio", "View in Portfolio"),
  },
  role: bi("Peran", "Role"),
  techStack: bi("Teknologi", "Tech Stack"),
  organization: bi("Organisasi", "Organizations"),
  volunteering: bi("Kegiatan Sukarela", "Volunteering"),
  gpa: bi("IPK", "GPA"),
  score: bi("Skor", "Score"),
  thesis: bi("Skripsi", "Thesis"),
  copyrightNotice: bi("Hak Cipta Dilindungi.", "All rights reserved."),
  framerTemplate: bi("Template Framer", "Framer Template"),
  footerNote: bi(
    "Dibangun dengan Next.js, Tailwind CSS, dan shadcn/ui.",
    "Built with Next.js, Tailwind CSS, and shadcn/ui."
  ),
  availableFor: profile.availability,
  openToWork: bi("Terbuka untuk Peluang Kerja", "Open to Work"),
  openToWorkShort: bi("Siap Bekerja", "Open to Work"),
  copyEmail: bi("Salin Email", "Copy Email"),
  copied: bi("Email Disalin!", "Copied!"),
  greeting: bi("Halo 👋", "Hi 👋"),
  backToTop: bi("Kembali ke Atas", "Back to Top"),
  contactSubcopy: profile.availability,
  dragStickerHint: bi("Coba geser stikernya", "Try dragging the stickers"),
  stickerBoardTitle: bi("Papan Stiker", "Sticker Board"),
  stickerBoardModes: {
    pile: bi("Tumpukan", "Pile"),
    tidy: bi("Grid", "Grid"),
    custom: bi("Susunan Bebas", "Custom"),
  },
  shuffle: bi("Acak", "Shuffle"),
  tidyUp: bi("Rapikan", "Tidy up"),
  stickerAreaLabel: bi(
    "Stiker kontak yang bisa digeser",
    "Draggable contact stickers"
  ),
  sayHi: bi("Halo!", "Say hi!"),
  tickerStrip: bi(
    "AYO TERHUBUNG · TERBUKA UNTUK PELUANG KERJA · SEMARANG ·",
    "LET'S CONNECT · OPEN TO WORK · SEMARANG ·"
  ),
  navigation: bi("Navigasi", "Navigation"),
  connect: bi("Mari Terhubung", "Connect"),
  basedIn: bi("Berdomisili di", "Based in"),
  collaboration: bi("Kolaborasi", "Collaboration"),
  letsBuildTogether: bi(
    "Yuk, bangun sesuatu bersama.",
    "Let's build something together."
  ),
  stickerPopovers: {
    email: bi("Kirim email ke saya", "Send me an email"),
    github: bi(
      "Lihat profil dan repositori GitHub",
      "View my GitHub profile and repositories"
    ),
    linkedin: bi("Terhubung di LinkedIn", "Connect on LinkedIn"),
    instagram: bi("Ikuti saya di Instagram", "Follow me on Instagram"),
    threads: bi("Ikuti saya di Threads", "Follow me on Threads"),
    website: bi(
      "Kunjungi hadidwirsty.vercel.app",
      "Visit hadidwirsty.vercel.app"
    ),
    cv: bi("Unduh CV (PDF)", "Download CV (PDF)"),
    avatar: bi("Avatar piksel Hadidwirsty", "Hadidwirsty's pixel avatar"),
    "open-to-work": bi(
      "Terbuka untuk peluang kerja baru",
      "Open to new opportunities"
    ),
    strava: bi("Aktivitas lari di Strava", "Strava running activities"),
    youtube: bi("Kanal YouTube", "YouTube channel"),
    react: bi(
      "Ekosistem React dan UI modular",
      "React ecosystem and modular UI"
    ),
    nextjs: bi(
      "Next.js App Router & Server Actions",
      "Next.js App Router & Server Actions"
    ),
    typescript: bi(
      "TypeScript dengan pemeriksaan tipe yang ketat",
      "TypeScript with strict type checking"
    ),
    "tailwind-css": bi(
      "Styling berbasis utilitas dengan Tailwind CSS",
      "Utility-first styling with Tailwind CSS"
    ),
  },
}

export const subpages = {
  about: {
    title: bi("Tentang", "About"),
    description: bi(
      "Saya mengembangkan dashboard operasional dan alur persetujuan untuk aplikasi web enterprise. Dengan TypeScript, React, dan Next.js, saya membangun antarmuka yang membantu tim memantau pekerjaan dan memproses pengajuan.",
      "I develop operational dashboards and approval workflows for enterprise web applications. Using TypeScript, React, and Next.js, I build interfaces that help teams track work and process requests."
    ),
  },
  contact: {
    title: bi("Kontak", "Contact"),
    description: bi(
      "Terbuka untuk peluang baru di bidang pengembangan perangkat lunak. Hubungi saya melalui email atau terhubung lewat LinkedIn dan GitHub.",
      "Open to new software engineering opportunities. Reach out by email or connect with me on LinkedIn and GitHub."
    ),
  },
  portfolio: {
    title: bi("Portofolio", "Portfolio"),
    description: bi(
      "Jelajahi 13 proyek web dari pengalaman magang, pekerjaan profesional, dan proyek pribadi saya.",
      "Explore 13 web projects I worked on during my internship, in professional roles, and independently."
    ),
  },
  stack: {
    title: bi("Keahlian", "Tech Stack"),
    description: bi(
      "Enam bidang keahlian utama yang mencakup TypeScript, React, Next.js, sistem styling, pengujian, dan keamanan aplikasi web.",
      "Six core areas of expertise spanning TypeScript, React, Next.js, styling systems, testing, and web application security."
    ),
  },
}

export type SkillGroup = {
  title: Bi
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: bi("Languages & Frameworks", "Core Languages & Frameworks"),
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React (19/18)",
      "Next.js (App Router, RSC)",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: bi("UI & Styling", "UI & Styling"),
    items: [
      "Tailwind CSS (v3 & v4)",
      "shadcn/ui",
      "Ant Design 5",
      "Radix UI",
      "Base UI",
      "Responsive Web Design",
    ],
  },
  {
    title: bi("State & Data Management", "State & Data Management"),
    items: [
      "TanStack Query (React Query)",
      "Zustand",
      "Redux",
      "React Hook Form",
      "Zod",
      "TanStack Table",
      "Recharts",
    ],
  },
  {
    title: bi("Testing & Web Security", "Testing & Web Security"),
    items: [
      "Vitest",
      "DOM Sanitization (XSS Hardening)",
      "HTTP CSP Headers",
      "Magic Bytes Binary Validation",
    ],
  },
  {
    title: bi("Cross-Framework Development", "Cross-Framework Development"),
    items: [
      "Angular (18, RxJS)",
      "Vue.js / Nuxt 3 (Pinia)",
      "Blazor Server (C# / .NET 8)",
    ],
  },
  {
    title: bi("Tools & Ecosystem", "Tools & Ecosystem"),
    items: [
      "Git",
      "GitLab",
      "GitHub",
      "Bitbucket",
      "Vite",
      "Webpack",
      "Postman",
      "RESTful API Integration",
      "AI-Assisted Development",
    ],
  },
]

export type EducationEntry = {
  id: string
  institution: string
  degree: Bi
  period: string
  score: Bi
  thesis?: {
    title: Bi
    url: string
  }
}

export const education: EducationEntry[] = [
  {
    id: "ugm",
    institution: "Universitas Gadjah Mada (UGM)",
    degree: bi(
      "Sarjana Ilmu Komputer (S.Kom.)",
      "Bachelor of Science in Computer Science (S.Kom.)"
    ),
    period: "Sep 2020 – Jul 2024",
    score: bi("3,74 / 4,00 — Pujian (Cum Laude)", "3.74 / 4.00 — Cum Laude"),
    thesis: {
      title: bi(
        "Keamanan Akses Embed Dashboard Metabase dengan JSON Web Token (JWT) pada Purwarupa Web Analytics Netmonk",
        "Securing Access to Embed Metabase Dashboards With JSON Web Token (JWT) in Netmonk's Prototype Web Analytics"
      ),
      url: "https://etd.repository.ugm.ac.id/penelitian/detail/239217",
    },
  },
  {
    id: "sman1-smg",
    institution: "SMA Negeri 1 Semarang",
    degree: bi("Jurusan IPA", "Science Track (IPA)"),
    period: "2017 – 2020",
    score: bi("92,27 / 100", "92.27 / 100"),
  },
]

export type AchievementEntry = {
  title: Bi
  issuer: string
  period: Bi
}

export const achievements: AchievementEntry[] = [
  {
    title: bi(
      "Juara 3, Kategori Analisis Data – DEXA-DIKE Innovation Award 2022",
      "3rd Place, Data Analysis Category – DEXA-DIKE Innovation Award 2022"
    ),
    issuer: "DIKE (Lab RPDL) & Dexa Group",
    period: bi("Okt 2022", "Oct 2022"),
  },
  {
    title: bi(
      "Finalis Hackathon – HackGov UGM 2021",
      "Hackathon Finalist – HackGov UGM 2021"
    ),
    issuer: "HackGov UGM",
    period: bi("Agu 2021", "Aug 2021"),
  },
]

export type OrganizationEntry = {
  org: string
  role: Bi
  period: string
}

export const himakomLeadership: OrganizationEntry = {
  org: "Himpunan Mahasiswa Ilmu Komputer UGM (HIMAKOM)",
  role: bi(
    "Kepala Divisi Minat dan Bakat",
    "Head of Interests and Talents Division"
  ),
  period: "Feb 2022 – Feb 2023",
}

export const organizations: OrganizationEntry[] = [
  himakomLeadership,
  {
    org: "Google Developer Student Clubs UGM (GDSC)",
    role: bi("Anggota Divisi Hacker", "Hacker Division Member"),
    period: "Nov 2021 – Nov 2022",
  },
  {
    org: "Himpunan Mahasiswa Ilmu Komputer UGM (HIMAKOM)",
    role: bi(
      "Staf Divisi Minat dan Bakat",
      "Interests and Talents Division Staff"
    ),
    period: "Feb 2021 – Feb 2022",
  },
  {
    org: "Jogja Information and Technology Session (JOINTS) UGM",
    role: bi("Staf Divisi Acara", "Events Division Staff"),
    period: "Nov 2020 – Apr 2021",
  },
]

export const kknVolunteering = {
  org: "KKN-PPM UGM Periode II",
  role: bi("Mahasiswa Peserta", "Student Participant"),
  period: bi("Jun 2023 – Agu 2023", "Jun 2023 – Aug 2023"),
}

export const volunteering: { org: string; role: Bi; period: string | Bi }[] = [
  kknVolunteering,
  {
    org: "PPSMB UGM",
    role: bi("Peserta", "Participant"),
    period: "Sep 2020",
  },
]

export interface TechStackItem {
  name: string
  src: string
}

export const FRONTEND_STACK: TechStackItem[] = [
  { name: "Next.js", src: "/images/pixel-art-sticker/nextjs-icon-sticker.png" },
  { name: "React", src: "/images/pixel-art-sticker/react-icon-sticker.png" },
  {
    name: "TypeScript",
    src: "/images/pixel-art-sticker/typescript-icon-sticker.png",
  },
  {
    name: "JavaScript",
    src: "/images/pixel-art-sticker/javascript-icon-sticker.png",
  },
  {
    name: "Tailwind CSS",
    src: "/images/pixel-art-sticker/tailwind-css-icon-sticker.png",
  },
  { name: "Vue.js", src: "/images/pixel-art-sticker/vuejs-icon-sticker.png" },
  { name: "Nuxt", src: "/images/pixel-art-sticker/nuxt-icon-sticker.png" },
  {
    name: "Angular",
    src: "/images/pixel-art-sticker/angular-icon-sticker.png",
  },
  { name: "HTML5", src: "/images/pixel-art-sticker/html-icon-sticker.png" },
  { name: "CSS3", src: "/images/pixel-art-sticker/css-icon-sticker.png" },
  { name: "Git", src: "/images/pixel-art-sticker/git-icon-sticker.png" },
  { name: "Vite", src: "/images/pixel-art-sticker/vite-icon-sticker.png" },
  { name: "Node.js", src: "/images/pixel-art-sticker/nodejs-icon-sticker.png" },
]
