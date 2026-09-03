import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Braces,
  Check,
  ChevronRight,
  Code2,
  Database,
  Download,
  FileText,
  GraduationCap,
  Layers3,
  Mail,
  Instagram,
  Menu,
  Network,
  Palette,
  Phone,
  School,
  Sparkles,
  Users,
  X,
} from "lucide-react";

type Language = "id" | "en";

const ASSETS = {
  portrait: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663567085695/EFXtwARINlAbmUmV.png",
  mark: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663567085695/NaUEuUKdWQcBValw.png",
  cvPdf: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/AshiNuQGcWSxkcqc.pdf",
  certificate: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/TXaTVqmooCuHTqrc.pdf",
  specDrivenCertificate: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/XnGFEPRifPHqZDaB.pdf",
  cloudCertificate: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/nKLzRNVRRDCelWJb.pdf",
  pythonCertificate: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/lkgONXEuqHgoUunt.pdf",
  laporinScreenshot: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/nGfQiFAtOpWmqDaF.png",
  santappScreenshot: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/donLBmdVMYigLvCS.png",
  seungbufestScreenshot: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/asvtypaQsVxAYyxx.png",
  laporinSource: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/aUnjpypJFmTkloKO.zip",
  santappSource: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/ucSBrAHCFRvLuWiF.zip",
  seungbufestSource: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663909294403/JScxKHIHceqmdZRb.zip",
};

const navigation = {
  id: [
    { label: "Keahlian", href: "#focus" },
    { label: "Pengalaman", href: "#experience" },
    { label: "Proyek", href: "#projects" },
    { label: "Sertifikat", href: "#credentials" },
    { label: "Kontak", href: "#contact" },
  ],
  en: [
    { label: "Expertise", href: "#focus" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact" },
  ],
};

const content = {
  id: {
    languageName: "Bahasa Indonesia",
    heroEyebrow: "Portofolio Sistem Informasi · Ciamis, Jawa Barat",
    heroKicker: "WEB DEVELOPER · SYSTEM ANALYSIS",
    heroTitle: <>Membangun solusi digital dari <em>kebutuhan yang jelas.</em></>,
    heroSummary: "Lulusan Sistem Informasi Universitas Siliwangi dengan IPK 3,75/4,00. Berpengalaman menganalisis kebutuhan, merancang UI/UX, dan mengembangkan sistem informasi berbasis web menggunakan Laravel dan MySQL.",
    explore: "Lihat keahlian",
    viewProjects: "Lihat proyek",
    download: "Unduh CV",
    signals: ["Analisis kebutuhan", "Pengembangan web", "UI/UX & BPMN"],
    focusMarker: "Keahlian utama",
    focusOverline: "Analisis hingga implementasi",
    focusTitle: <>Keahlian yang menghubungkan <em>masalah</em> dengan solusi.</>,
    focusNote: "Saya memadukan sudut pandang Sistem Informasi dengan kemampuan web development untuk memahami kebutuhan, menyusun alur, dan membangun solusi digital yang relevan.",
    focusAreas: [
      { index: "01", evidence: "ANALYSIS / SCOPE", icon: Code2, title: "Analisis sistem", copy: "Menggali kebutuhan pengguna, memetakan proses, dan menyusun ruang lingkup agar solusi dibangun dengan arah yang jelas.", tags: ["Requirement Analysis", "BPMN", "System Modeling"] },
      { index: "02", evidence: "BUILD / WEB", icon: Database, title: "Web development", copy: "Mengembangkan aplikasi berbasis web dengan PHP, Laravel, MySQL, HTML, CSS, dan JavaScript untuk kebutuhan akademik maupun organisasi.", tags: ["PHP", "Laravel", "MySQL"] },
      { index: "03", evidence: "DESIGN / EXPERIENCE", icon: Palette, title: "UI/UX design", copy: "Menerjemahkan kebutuhan menjadi wireframe, prototype, dan antarmuka yang lebih mudah dipahami oleh pengguna.", tags: ["Figma", "Wireframe", "Prototype"] },
    ],
    evidence: [
      ["CARA KERJA / 01", "Kebutuhan sebelum fitur", "Memahami pengguna dan proses sebelum menentukan fitur yang akan dibuat."],
      ["CARA KERJA / 02", "Struktur sebelum implementasi", "Menggunakan BPMN, pemodelan sistem, dan rancangan antarmuka sebagai fondasi."],
      ["CARA KERJA / 03", "Solusi yang bisa digunakan", "Mengembangkan sistem dengan perhatian pada alur, dokumentasi, dan kebutuhan nyata."],
    ],
    processMarker: "Cara kerja",
    processTitle: <>Dari kebutuhan ke <em>implementasi.</em></>,
    processCopy: "Setiap proyek dimulai dari memahami konteks, memetakan proses, merancang pengalaman pengguna, lalu mengembangkan fitur secara terarah.",
    workflow: [
      ["01", "Pahami kebutuhan", "Mengidentifikasi tujuan, pengguna, informasi, dan batasan sistem."],
      ["02", "Petakan proses", "Menerjemahkan kebutuhan menjadi alur bisnis, aktor, dan struktur data."],
      ["03", "Rancang solusi", "Membuat wireframe, prototype, dan keputusan desain yang dapat ditinjau."],
      ["04", "Bangun dan dokumentasikan", "Mengimplementasikan fitur lalu mencatat keputusan pengembangan agar mudah dikembangkan."],
    ],
    experienceMarker: "Pengalaman",
    experienceOverline: "Kerja praktik · KKN · organisasi",
    experienceTitle: <>Pengalaman yang membentuk <em>cara kerja.</em></>,
    experienceNote: "Pengalaman Malika berkembang dari ketertarikan pada teknologi dan organisasi sekolah hingga pengembangan sistem informasi untuk kebutuhan publik dan UMKM.",
    internshipTitle: "Kerja Praktik — Badan Pusat Statistik Kota Tasikmalaya",
    internshipDate: "2025 · Tim Desa Cinta Statistik",
    internshipCopy: "Berkontribusi pada pengembangan sistem informasi pengaduan layanan masyarakat LaporinAja dan website kelurahan dalam konteks program Desa Cinta Statistik.",
    internshipBullets: ["Menganalisis kebutuhan sistem, memodelkan proses bisnis menggunakan BPMN, dan merancang UI/UX dengan Figma.", "Berkontribusi pada fitur pengajuan pengaduan, klasifikasi, dashboard admin, tindak lanjut, dan status laporan.", "Mempelajari content planning serta mengikuti pelatihan digital marketing, UMKM, dan pemanfaatan data dari BPS."],
    kknTitle: "KKN — Sukamukti, Cisayong, Tasikmalaya",
    kknDate: "Semester 5 · Program kerja SUBERHAT, TANGKAS, dan DIGINAWI",
    kknCopy: "Mendukung program kebersihan, kesehatan, pencegahan stunting, digitalisasi informasi wisata, dan penguatan UMKM di Desa Sukamukti.",
    kknBullets: ["SUBERHAT: pemilahan sampah, pemanfaatan sampah organik menjadi pakan maggot, dan pembuatan TPS organik.", "TANGKAS: sosialisasi PHBS, demonstrasi PMT, buku saku, dan banner pencegahan stunting.", "DIGINAWI: labelling UMKM, pembuatan NIB, pendaftaran Google Maps, dan Sukamukti Smart Map (SSM)."],
    schoolTitle: "Awal ketertarikan pada teknologi dan organisasi",
    schoolCopy: "Saat SMP di SMPN 1 Cihaurbeuti, menjadi OSIS Sekbid 9 bidang TIK dan membantu mengatur media sosial sekolah. Saat SMA 2 Tasikmalaya, menjadi bendahara OSIS dan mengikuti program kaderisasi serta MPLS.",
    projectsMarker: "Proyek pilihan",
    projectsOverline: "Proyek akademik · magang · tugas akhir",
    projectsTitle: <>Membuat produk digital yang <em>berangkat dari konteks.</em></>,
    projectsNote: "Beberapa proyek berikut menunjukkan perjalanan dari perancangan sistem dan antarmuka hingga pengembangan fitur web yang lebih siap digunakan.",
    projects: [
      { number: "01", title: "LaporinAja", type: "TUGAS AKHIR · PENGEMBANGAN LANJUTAN", copy: "Sistem informasi pengaduan layanan masyarakat yang dikembangkan dari proyek magang di BPS Kota Tasikmalaya. Memuat pengajuan laporan, klasifikasi, dashboard admin, tindak lanjut, status laporan, serta alur pelacakan.", tags: ["Laravel", "MySQL", "BPMN", "Figma"], icon: "queue", screenshot: ASSETS.laporinScreenshot, source: ASSETS.laporinSource },
      { number: "02", title: "Santapp", type: "PROYEK MATA KULIAH · SEMESTER 6", copy: "Website pemesanan makanan yang terinspirasi dari alur pemesanan Gojek, dengan fokus pada produk UMKM cireng Teh Nenden.", tags: ["Web Development", "Food Ordering", "UMKM"], icon: "food", screenshot: ASSETS.santappScreenshot, source: ASSETS.santappSource },
      { number: "03", title: "Seungbufest", type: "PROYEK STARTUP · SEMESTER 7", copy: "Website pencari lomba dan promotor kompetisi yang membantu pengguna menemukan informasi lomba secara lebih terarah.", tags: ["Startup", "UI/UX", "Competition Platform"], icon: "search", screenshot: ASSETS.seungbufestScreenshot, source: ASSETS.seungbufestSource },
    ],
    educationMarker: "Pendidikan",
    educationTitle: <>Fondasi akademik di <em>Sistem Informasi.</em></>,
    educationCopy: "Riwayat pendidikan berikut ditampilkan secara ringkas dari pendidikan awal hingga fondasi akademik yang paling relevan untuk karier di bidang teknologi.",
    educationHistory: [
      { level: "TK", institution: "TK Ketilang", year: "2010", detail: "Pendidikan anak usia dini" },
      { level: "SD", institution: "SDN 1 Sukamanah", year: "2016", detail: "Pendidikan dasar" },
      { level: "SMP", institution: "SMPN 1 Cihaurbeuti", year: "2019", detail: "OSIS Sekbid 9 bidang TIK · membantu mengelola media sosial sekolah" },
      { level: "SMA", institution: "SMAN 2 Tasikmalaya", year: "2022", detail: "Bendahara OSIS · mengikuti kaderisasi dan MPLS" },
      { level: "S1", institution: "Universitas Siliwangi", year: "2026", detail: "Sistem Informasi · IPK 3,75/4,00 · selesai 2026" },
    ],
    workshops: ["Gemini Unity Festival · 2026", "Dicoding courses: software development, cloud, Gen AI, and Python · 2026", "BPS training: digital marketing, MSME incubation, and data dissemination · 2025"],
    credentialsMarker: "Sertifikat & pelatihan",
    credentialsOverline: "Pembelajaran terstruktur · bukti perkembangan",
    credentialsTitle: <>Bukti belajar yang <em>terus berkembang.</em></>,
    credentialsNote: "Kredensial berikut merangkum course Dicoding yang relevan dengan pengembangan software, cloud, AI, dan Python, serta pelatihan yang diikuti selama kerja praktik di BPS.",
    credentials: [
      { title: "Gemini Unity Festival 2026", organization: "UKM KPM Universitas Siliwangi & Google Student Ambassador Hub", date: "28 Juli 2026", type: "CERTIFICATE · AI INNOVATION", skills: ["Artificial Intelligence (AI)", "Digital Intelligence"], href: ASSETS.certificate, linkLabel: "Lihat sertifikat" },
      { title: "Spec-Driven Development dengan Kiro", organization: "Dicoding Indonesia", date: "24 Agustus 2026 · berlaku hingga 24 Agustus 2029", type: "COURSE CERTIFICATE · SOFTWARE DEVELOPMENT", skills: ["Software Development", "Requirements Analysis", "Prompt Engineering"], href: ASSETS.specDrivenCertificate, linkLabel: "Lihat sertifikat" },
      { title: "Belajar Dasar Cloud dan Gen AI di AWS", organization: "Dicoding Indonesia", date: "28 Agustus 2026 · berlaku hingga 28 Agustus 2029", type: "COURSE CERTIFICATE · CLOUD & AI", skills: ["Amazon Web Services (AWS)", "Cloud Computing", "Generative AI"], href: ASSETS.cloudCertificate, linkLabel: "Lihat sertifikat" },
      { title: "Memulai Pemrograman dengan Python", organization: "Dicoding Indonesia", date: "28 Agustus 2026 · berlaku hingga 28 Agustus 2029", type: "COURSE CERTIFICATE · PYTHON", skills: ["Python", "Object-Oriented Programming", "Unit Testing"], href: ASSETS.pythonCertificate, linkLabel: "Lihat sertifikat" },
      { title: "Digital Marketing, Affiliate Program & Content Creator Training", organization: "BPS - Statistics Indonesia · BPS Kota Tasikmalaya", date: "Juni 2025", type: "BPS TRAINING · CONTENT", skills: ["Digital Marketing", "Content Creation", "Affiliate Marketing"], href: "", linkLabel: "Training record" },
      { title: "MSME Business Incubation Training: Turning Data into Action", organization: "BPS - Statistics Indonesia · BPS Kota Tasikmalaya", date: "Juli 2025", type: "BPS TRAINING · MSME", skills: ["Business Incubation", "Data-Driven Decision Making", "MSME Development"], href: "", linkLabel: "Training record" },
      { title: "Family-Based MSME Data Tabulation, Analysis & Dissemination Training", organization: "BPS - Statistics Indonesia · BPS Kota Tasikmalaya", date: "Juli 2025", type: "BPS TRAINING · DATA", skills: ["Data Analysis", "Data Tabulation", "Data Dissemination", "Data Processing"], href: "", linkLabel: "Training record" },
    ],
    contactMarker: "Kontak",
    contactTitle: <>Mari membangun solusi digital yang <em>bermanfaat.</em></>,
    contactCopy: "Terbuka untuk peluang kerja junior, program pengembangan, maupun kolaborasi di bidang web development, system analysis, dan digital solutions.",
    emailLabel: "Email Malika",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
    linkedinLabel: "Profil LinkedIn",
    footer: "Portofolio · Sistem Informasi · Ciamis, Jawa Barat",
  },
  en: {
    languageName: "English",
    heroEyebrow: "Information Systems Portfolio · Ciamis, West Java",
    heroKicker: "WEB DEVELOPER · SYSTEM ANALYSIS",
    heroTitle: <>Building digital solutions from <em>clear requirements.</em></>,
    heroSummary: "Information Systems graduate from Universitas Siliwangi with a 3.75/4.00 GPA. Experienced in requirements analysis, UI/UX design, and web-based information system development using Laravel and MySQL.",
    explore: "Explore expertise",
    viewProjects: "View projects",
    download: "Download CV",
    signals: ["Requirements analysis", "Web development", "UI/UX & BPMN"],
    focusMarker: "Core expertise",
    focusOverline: "From analysis to implementation",
    focusTitle: <>Capabilities connecting <em>problems</em> with solutions.</>,
    focusNote: "Malika combines an Information Systems perspective with web development skills to understand requirements, structure processes, and build relevant digital solutions.",
    focusAreas: [
      { index: "01", evidence: "ANALYSIS / SCOPE", icon: Code2, title: "System analysis", copy: "Gathering user needs, mapping processes, and defining scope so a solution is built with clear direction.", tags: ["Requirement Analysis", "BPMN", "System Modeling"] },
      { index: "02", evidence: "BUILD / WEB", icon: Database, title: "Web development", copy: "Developing web-based applications with PHP, Laravel, MySQL, HTML, CSS, and JavaScript for academic and organisational needs.", tags: ["PHP", "Laravel", "MySQL"] },
      { index: "03", evidence: "DESIGN / EXPERIENCE", icon: Palette, title: "UI/UX design", copy: "Translating requirements into wireframes, prototypes, and interfaces that are easier for users to understand.", tags: ["Figma", "Wireframe", "Prototype"] },
    ],
    evidence: [
      ["WORKING NOTE / 01", "Requirements before features", "Understand users and processes before deciding which features to build."],
      ["WORKING NOTE / 02", "Structure before implementation", "Use BPMN, system modelling, and interface design as a foundation."],
      ["WORKING NOTE / 03", "Solutions that can be used", "Develop with attention to flows, documentation, and real user needs."],
    ],
    processMarker: "Working process",
    processTitle: <>From requirements to <em>implementation.</em></>,
    processCopy: "Every project starts by understanding context, mapping processes, designing the user experience, and developing features with direction.",
    workflow: [
      ["01", "Understand requirements", "Identify goals, users, information, and system constraints."],
      ["02", "Map the process", "Translate requirements into business flows, actors, and data structures."],
      ["03", "Design the solution", "Create wireframes, prototypes, and design decisions that can be reviewed."],
      ["04", "Build and document", "Implement features and record development decisions for future improvement."],
    ],
    experienceMarker: "Experience",
    experienceOverline: "Internship · community service · leadership",
    experienceTitle: <>Experience that shaped <em>how I work.</em></>,
    experienceNote: "Malika's journey grew from an early interest in technology and school organisations into information-system development for public-service and MSME needs.",
    internshipTitle: "Internship — Badan Pusat Statistik Kota Tasikmalaya",
    internshipDate: "2025 · Desa Cinta Statistik project team",
    internshipCopy: "Contributed to LaporinAja, a public complaint information system, and a kelurahan website in the context of the Desa Cinta Statistik programme.",
    internshipBullets: ["Performed system requirements analysis, business process modelling using BPMN, and UI/UX design using Figma.", "Contributed to complaint submission, classification, admin dashboard, follow-up, and report status features.", "Learned content planning and joined BPS training sessions on digital marketing, MSMEs, and impactful data use."],
    kknTitle: "Community Service — Sukamukti, Cisayong, Tasikmalaya",
    kknDate: "Semester 5 · SUBERHAT, TANGKAS, and DIGINAWI programmes",
    kknCopy: "Supported environmental, health, stunting-prevention, tourism-information, and MSME digitalisation programmes in Sukamukti Village.",
    kknBullets: ["SUBERHAT: waste sorting, organic-waste maggot feed, and an organic waste collection point.", "TANGKAS: clean and healthy living education, supplementary food demonstration, booklet, and prevention banner.", "DIGINAWI: MSME labelling, business identification number support, Google Maps registration, and Sukamukti Smart Map (SSM)."],
    schoolTitle: "Early interest in technology and leadership",
    schoolCopy: "At SMPN 1 Cihaurbeuti, served in OSIS as Section 9 for ICT and helped manage school social media. At SMA 2 Tasikmalaya, served as OSIS treasurer and joined student orientation and leadership programmes.",
    projectsMarker: "Selected projects",
    projectsOverline: "Academic projects · internship · final project",
    projectsTitle: <>Digital products that <em>start with context.</em></>,
    projectsNote: "These projects show a path from system and interface design to web feature development that is closer to real-world use.",
    projects: [
      { number: "01", title: "LaporinAja", type: "FINAL PROJECT · FURTHER DEVELOPMENT", copy: "A public complaint information system extended from Malika's BPS internship project. It includes report submission, classification, admin dashboard, follow-up, status updates, and a tracking flow.", tags: ["Laravel", "MySQL", "BPMN", "Figma"], icon: "queue", screenshot: ASSETS.laporinScreenshot, source: ASSETS.laporinSource },
      { number: "02", title: "Santapp", type: "COURSE PROJECT · SEMESTER 6", copy: "A food-ordering website inspired by the Gojek ordering flow, focused on the MSME product Cireng Teh Nenden.", tags: ["Web Development", "Food Ordering", "MSME"], icon: "food", screenshot: ASSETS.santappScreenshot, source: ASSETS.santappSource },
      { number: "03", title: "Seungbufest", type: "STARTUP PROJECT · SEMESTER 7", copy: "A competition discovery and promotion website designed to help users find relevant competition information more easily.", tags: ["Startup", "UI/UX", "Competition Platform"], icon: "search", screenshot: ASSETS.seungbufestScreenshot, source: ASSETS.seungbufestSource },
    ],
    educationMarker: "Education",
    educationTitle: <>An academic foundation in <em>Information Systems.</em></>,
    educationCopy: "The following timeline presents Malika's education from early schooling to the academic foundation most relevant to a technology career.",
    educationHistory: [
      { level: "TK", institution: "TK Ketilang", year: "2010", detail: "Early childhood education" },
      { level: "SD", institution: "SDN 1 Sukamanah", year: "2016", detail: "Primary education" },
      { level: "SMP", institution: "SMPN 1 Cihaurbeuti", year: "2019", detail: "OSIS Section 9 for ICT · helped manage school social media" },
      { level: "SMA", institution: "SMAN 2 Tasikmalaya", year: "2022", detail: "OSIS Treasurer · joined student orientation and leadership programmes" },
      { level: "Bachelor's", institution: "Universitas Siliwangi", year: "2026", detail: "Information Systems · GPA 3.75/4.00 · completed 2026" },
    ],
    workshops: ["Gemini Unity Festival · 2026", "Dicoding courses: software development, cloud, Gen AI, and Python · 2026", "BPS training: digital marketing, MSME incubation, and data dissemination · 2025"],
    credentialsMarker: "Certificates & training",
    credentialsOverline: "Structured learning · evidence of growth",
    credentialsTitle: <>Evidence of learning that <em>keeps evolving.</em></>,
    credentialsNote: "These credentials bring together Dicoding courses relevant to software development, cloud, AI, and Python, along with training attended during the BPS internship.",
    credentials: [
      { title: "Gemini Unity Festival 2026", organization: "UKM KPM Universitas Siliwangi & Google Student Ambassador Hub", date: "July 28, 2026", type: "CERTIFICATE · AI INNOVATION", skills: ["Artificial Intelligence (AI)", "Digital Intelligence"], href: ASSETS.certificate, linkLabel: "View certificate" },
      { title: "Spec-Driven Development dengan Kiro", organization: "Dicoding Indonesia", date: "August 24, 2026 · valid until August 24, 2029", type: "COURSE CERTIFICATE · SOFTWARE DEVELOPMENT", skills: ["Software Development", "Requirements Analysis", "Prompt Engineering"], href: ASSETS.specDrivenCertificate, linkLabel: "View certificate" },
      { title: "Belajar Dasar Cloud dan Gen AI di AWS", organization: "Dicoding Indonesia", date: "August 28, 2026 · valid until August 28, 2029", type: "COURSE CERTIFICATE · CLOUD & AI", skills: ["Amazon Web Services (AWS)", "Cloud Computing", "Generative AI"], href: ASSETS.cloudCertificate, linkLabel: "View certificate" },
      { title: "Memulai Pemrograman dengan Python", organization: "Dicoding Indonesia", date: "August 28, 2026 · valid until August 28, 2029", type: "COURSE CERTIFICATE · PYTHON", skills: ["Python", "Object-Oriented Programming", "Unit Testing"], href: ASSETS.pythonCertificate, linkLabel: "View certificate" },
      { title: "Digital Marketing, Affiliate Program & Content Creator Training", organization: "BPS - Statistics Indonesia · BPS Kota Tasikmalaya", date: "June 2025", type: "BPS TRAINING · CONTENT", skills: ["Digital Marketing", "Content Creation", "Affiliate Marketing"], href: "", linkLabel: "Training record" },
      { title: "MSME Business Incubation Training: Turning Data into Action", organization: "BPS - Statistics Indonesia · BPS Kota Tasikmalaya", date: "July 2025", type: "BPS TRAINING · MSME", skills: ["Business Incubation", "Data-Driven Decision Making", "MSME Development"], href: "", linkLabel: "Training record" },
      { title: "Family-Based MSME Data Tabulation, Analysis & Dissemination Training", organization: "BPS - Statistics Indonesia · BPS Kota Tasikmalaya", date: "July 2025", type: "BPS TRAINING · DATA", skills: ["Data Analysis", "Data Tabulation", "Data Dissemination", "Data Processing"], href: "", linkLabel: "Training record" },
    ],
    contactMarker: "Contact",
    contactTitle: <>Let's build digital solutions that <em>make an impact.</em></>,
    contactCopy: "Open to junior roles, development programmes, and collaborations in web development, system analysis, and digital solutions.",
    emailLabel: "Email Malika",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
    linkedinLabel: "LinkedIn profile",
    footer: "Portfolio · Information Systems · Ciamis, West Java",
  },
} as const;

function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="0 0 72 52" aria-hidden="true">
      <path d="M7 43V10c7 0 9 22 17 22s10-22 17-22c7 0 9 22 17 22V43" />
      <path d="M13 43c6 0 8-25 17-25s10 25 21 25c5 0 7-10 9-18" />
      <circle cx="36" cy="32" r="3" />
    </svg>
  );
}

function SectionMarker({ number, children }: { number: string; children: string }) {
  return <div className="section-marker"><span>{number}</span><i /><p>{children}</p></div>;
}

function ProjectPreview({ icon, screenshot, title }: { icon: string; screenshot: string; title: string }) {
  if (screenshot) return <div className="project-screen screenshot-preview"><img src={screenshot} alt={`${title} project screenshot`} /></div>;
  if (icon === "food") {
    return <div className="project-screen food-preview"><div className="food-top"><span>✦ SANTAPP</span><small>Cireng Teh Nenden</small></div><div className="food-product"><div className="food-bowl">◌</div><div><b>Cireng Original</b><span>Order makanan UMKM</span></div><strong>+ ADD</strong></div><div className="food-product faded"><div className="food-bowl">◌</div><div><b>Cireng Isi</b><span>Menu pilihan hari ini</span></div><strong>+ ADD</strong></div></div>;
  }
  if (icon === "search") {
    return <div className="project-screen rag-preview"><div className="rag-search"><span className="search-icon" />Cari lomba yang sesuai...</div><div className="competition-row"><span>OPEN</span><div><b>UI/UX Design Competition</b><small>Deadline · 20 July 2025</small></div><ArrowUpRight size={12} /></div><div className="competition-row"><span>NEW</span><div><b>National Business Case</b><small>Online · Student category</small></div><ArrowUpRight size={12} /></div></div>;
  }
  return <div className="project-screen queue-preview"><aside><i /><i /><i /></aside><div className="queue-main"><div className="screen-title"><span /> LAPORINAJA <small>ADMIN DASHBOARD</small></div><div className="queue-columns"><div><span>NEW REPORTS</span><p /><p /></div><div><span>FOLLOW-UP</span><p /><p /></div></div><div className="queue-status"><i /> TRACKING FLOW ACTIVE</div></div></div>;
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const t = content[language];
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.lang = language;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    const updateScrollState = () => setShowScrollTop(window.scrollY > 520);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Back to Malika's home page">
          <span className="brand-mark"><img src={ASSETS.mark} alt="" /><Mark /></span>
          <span className="brand-name">Malika<span>.</span></span>
          <small><b>MA // 01</b><span>Portfolio<br />Information Systems</span></small>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation[language].map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switcher" aria-label="Language selector">
            <button type="button" className={language === "id" ? "active" : ""} onClick={() => setLanguage("id")} aria-pressed={language === "id"}>ID</button>
            <span>/</span>
            <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button>
          </div>
          <a className="header-contact" href="#contact">{language === "id" ? "Terbuka untuk peluang" : "Open to opportunities"} <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={22} /> : <Menu size={23} />}</button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top"><span className="mobile-menu-label">{language === "id" ? "Navigasi" : "Navigate"}</span><div className="language-switcher"><button type="button" className={language === "id" ? "active" : ""} onClick={() => setLanguage("id")}>ID</button><span>/</span><button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button></div></div>
        {navigation[language].map((item, index) => <a key={item.href} href={item.href} onClick={closeMenu}><span>0{index + 1}</span>{item.label}<ArrowDownRight size={23} /></a>)}
        <a className="mobile-email" href="mailto:malikafanyzara34@gmail.com" onClick={closeMenu}>malikafanyzara34@gmail.com</a>
      </div>

      <main id="main-content">
        <section id="top" className="hero-section" aria-labelledby="hero-title">
          <aside className="hero-rail" aria-hidden="true"><span>01</span><i /><small>PORTFOLIO / 2026</small></aside>
          <div className="hero-copy reveal-one">
            <div className="eyebrow"><span /> {t.heroEyebrow}</div>
            <p className="hero-kicker">{t.heroKicker}</p>
            <h1 id="hero-title">{t.heroTitle}</h1>
            <p className="hero-summary">{t.heroSummary}</p>
            <div className="hero-actions">
              <a className="button button-light" href="#focus">{t.explore} <ArrowRight size={17} /></a>
              <a className="inline-link" href="#projects">{t.viewProjects} <ArrowDownRight size={17} /></a>
              <a className="button button-cv" href={ASSETS.cvPdf} download="CVMALIKAFANYZAR.pdf" target="_blank" rel="noreferrer"><span>{t.download}</span><Download size={16} /></a>
            </div>
            <div className="signal-row" aria-label="Core focus areas">{t.signals.map((signal, index) => <span key={signal}>{index === 0 ? <Braces size={15} /> : index === 1 ? <Network size={15} /> : <Sparkles size={15} />}{signal}</span>)}</div>
          </div>
          <div className="hero-visual reveal-two"><div className="portrait-grid" aria-hidden="true" /><div className="portrait-frame"><img src={ASSETS.portrait} alt="Professional portrait of Malika Fanyzar Azzahra." /></div></div>
          <div className="hero-footnote reveal-three"><span>Requirements → analysis → design → web development.</span><strong>INFORMATION SYSTEMS · WEB DEVELOPMENT</strong></div>
        </section>

        <section className="motion-marquee" aria-label="Engineering disciplines"><div className="marquee-viewport"><div className="marquee-track"><div className="marquee-set"><span>WEB DEVELOPMENT</span><i>✦</i><span>SYSTEM ANALYSIS</span><i>✦</i><span>UI/UX DESIGN</span><i>✦</i><span>LARAVEL · MYSQL</span><i>✦</i><span>DIGITAL SOLUTIONS</span><i>✦</i></div><div className="marquee-set" aria-hidden="true"><span>WEB DEVELOPMENT</span><i>✦</i><span>SYSTEM ANALYSIS</span><i>✦</i><span>UI/UX DESIGN</span><i>✦</i><span>LARAVEL · MYSQL</span><i>✦</i><span>DIGITAL SOLUTIONS</span><i>✦</i></div></div></div></section>

        <section id="focus" className="focus-section" aria-labelledby="focus-title" data-reveal>
          <div className="section-wrap">
            <div className="section-heading"><div className="marker-stack"><SectionMarker number="02">{t.focusMarker}</SectionMarker><span className="dossier-stamp">MA // FOCUS FILE</span></div><div><p className="overline">{t.focusOverline}</p><h2 id="focus-title">{t.focusTitle}</h2></div><p className="heading-note">{t.focusNote}</p></div>
            <div className="focus-grid">{t.focusAreas.map((area) => { const Icon = area.icon; return <article className="focus-card" key={area.index}><div className="focus-card-top"><span>{area.index}</span><small>{area.evidence}</small><Icon size={22} strokeWidth={1.55} /></div><h3>{area.title}</h3><p>{area.copy}</p><div className="tag-list">{area.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="focus-card-state"><span>Skill set</span><b>{language === "id" ? "Dikembangkan melalui proyek" : "Developed through projects"}</b></div></article>; })}</div>
            <div className="focus-evidence" aria-label="Working principles">{t.evidence.map(([label, title, copy]) => <div key={label}><span>{label}</span><strong>{title}</strong><p>{copy}</p></div>)}</div>
            <div className="focus-note"><ShieldCheckIcon /><p><strong>{language === "id" ? "Fondasi terverifikasi." : "Verified foundation."}</strong> {language === "id" ? "Informasi ini dirangkum dari CV dan pengalaman yang dibagikan Malika." : "This information is summarised from Malika's CVs and shared experience."}</p></div>
          </div>
        </section>

        <section id="approach" className="approach-section" aria-labelledby="approach-title" data-reveal><div className="section-wrap approach-layout"><div className="approach-intro"><div className="marker-stack"><SectionMarker number="03">{t.processMarker}</SectionMarker><span className="dossier-stamp">MA // DECISION LOG</span></div><h2 id="approach-title">{t.processTitle}</h2><p>{t.processCopy}</p><div className="approach-mark"><Mark /><span>{language === "id" ? "Kejelasan adalah bagian dari implementasi." : "Clarity is part of the implementation."}</span></div></div><ol className="workflow-list">{t.workflow.map(([number, title, copy]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><ChevronRight size={20} strokeWidth={1.5} /></li>)}</ol></div></section>

        <section id="experience" className="experience-section" aria-labelledby="experience-title" data-reveal><div className="section-wrap"><div className="section-heading"><div className="marker-stack"><SectionMarker number="04">{t.experienceMarker}</SectionMarker><span className="dossier-stamp">MA // EXPERIENCE FILE</span></div><div><p className="overline">{t.experienceOverline}</p><h2 id="experience-title">{t.experienceTitle}</h2></div><p className="heading-note">{t.experienceNote}</p></div><div className="experience-grid"><article className="experience-card featured"><div className="experience-card-top"><span>01</span><small>INTERNSHIP / BPS</small><BriefcaseIcon /></div><h3>{t.internshipTitle}</h3><p className="experience-date">{t.internshipDate}</p><p>{t.internshipCopy}</p><ul>{t.internshipBullets.map((bullet) => <li key={bullet}><Check size={15} />{bullet}</li>)}</ul></article><article className="experience-card"><div className="experience-card-top"><span>02</span><small>COMMUNITY / KKN</small><Users size={22} strokeWidth={1.55} /></div><h3>{t.kknTitle}</h3><p className="experience-date">{t.kknDate}</p><p>{t.kknCopy}</p><ul>{t.kknBullets.map((bullet) => <li key={bullet}><Check size={15} />{bullet}</li>)}</ul></article></div><div className="school-record"><School size={21} /><div><span>{t.schoolTitle}</span><p>{t.schoolCopy}</p></div></div></div></section>

        <section id="projects" className="roadmap-section projects-section" aria-labelledby="projects-title" data-reveal><div className="section-wrap"><div className="roadmap-heading"><div className="marker-stack"><SectionMarker number="05">{t.projectsMarker}</SectionMarker><span className="dossier-stamp">MA // PROJECT REGISTER</span></div><div><p className="overline">{t.projectsOverline}</p><h2 id="projects-title">{t.projectsTitle}</h2></div></div><p className="projects-disclaimer">{t.projectsNote}</p><div className="projects-grid">{t.projects.map((project) => <article className="project-card" key={project.title}><div className="project-window"><div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>malika / project</span><small>{project.number}</small></div><ProjectPreview icon={project.icon} screenshot={project.screenshot} title={project.title} /></div><div className="project-card-copy"><div className="project-meta"><span>{project.number}</span><small>{project.type}</small></div><h3>{project.title}</h3><p>{project.copy}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><span className="project-action is-pending"><FileText size={12} /> {language === "id" ? "Bukti proyek tersedia" : "Project evidence"}</span><a className="project-action" href={project.source} target="_blank" rel="noreferrer"><Code2 size={12} /> Source code</a></div></div></article>)}</div><div className="research-strip"><div><Layers3 size={21} /><span>{language === "id" ? "Prinsip proyek" : "Project principle"}</span></div><p>{language === "id" ? "Teknologi digunakan untuk membantu pengguna, merapikan proses, dan membuat solusi lebih mudah dipahami—bukan sekadar menambah fitur." : "Technology should help users, clarify processes, and make solutions easier to understand—not simply add more features."}</p></div></div></section>

        <section className="education-section proof-section" aria-labelledby="education-title" data-reveal><div className="section-wrap proof-layout"><div className="proof-copy"><div className="marker-stack"><SectionMarker number="06">{t.educationMarker}</SectionMarker><span className="dossier-stamp">MA // PROFILE REGISTER</span></div><h2 id="education-title">{t.educationTitle}</h2><p>{t.educationCopy}</p></div><div className="education-list"><div className="education-history">{t.educationHistory.map((item, index) => <div className={`education-row ${index === t.educationHistory.length - 1 ? "current" : ""}`} key={item.level}><span className="education-level">{item.level}</span><div><strong>{item.institution}</strong><small>{item.detail}</small></div><span className="education-year">{item.year}</span>{index === t.educationHistory.length - 1 ? <GraduationCap size={20} /> : <span className="education-dot" />}</div>)}</div><div className="workshop-record"><span><Sparkles size={17} /> {language === "id" ? "Workshop & pengembangan" : "Workshops & development"}</span><ul>{t.workshops.map((workshop) => <li key={workshop}>{workshop}</li>)}</ul><a className="certificate-link" href={ASSETS.certificate} target="_blank" rel="noreferrer"><Award size={14} /> {language === "id" ? "Lihat sertifikat" : "View certificate"}</a></div></div></div></section>

        <section id="credentials" className="credentials-section" aria-labelledby="credentials-title" data-reveal><div className="section-wrap"><div className="section-heading"><div className="marker-stack"><SectionMarker number="07">{t.credentialsMarker}</SectionMarker><span className="dossier-stamp">MA // CREDENTIAL REGISTER</span></div><div><p className="overline">{t.credentialsOverline}</p><h2 id="credentials-title">{t.credentialsTitle}</h2></div><p className="heading-note">{t.credentialsNote}</p></div><div className="credentials-grid">{t.credentials.map((credential, index) => <article className={`credential-card ${credential.href ? "has-media" : "record-only"}`} key={credential.title}><div className="credential-card-top"><span>{String(index + 1).padStart(2, "0")}</span><small>{credential.type}</small><Award size={21} strokeWidth={1.55} /></div><h3>{credential.title}</h3><p className="credential-organization">{credential.organization}</p><p className="credential-date">{credential.date}</p><div className="tag-list">{credential.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>{credential.href ? <a className="certificate-link" href={credential.href} target="_blank" rel="noreferrer"><Award size={14} /> {credential.linkLabel}</a> : <span className="credential-record"><FileText size={13} /> {credential.linkLabel}</span>}</article>)}</div></div></section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title" data-reveal><div className="contact-grid-pattern" aria-hidden="true" /><div className="section-wrap contact-layout"><div className="contact-mark"><Mark /><span>MA //<br />08</span></div><div className="contact-copy"><div className="marker-stack"><SectionMarker number="08">{t.contactMarker}</SectionMarker><span className="dossier-stamp">MA // AVAILABILITY FILE</span></div><h2 id="contact-title">{t.contactTitle}</h2><p>{t.contactCopy}</p><div className="contact-actions"><a className="button button-light" href="mailto:malikafanyzara34@gmail.com">{t.emailLabel} <Mail size={17} /></a><a className="inline-link light-link" href="https://wa.me/6285877088810" target="_blank" rel="noreferrer">{t.whatsappLabel} <Phone size={17} /></a><a className="inline-link light-link" href="https://www.instagram.com/maleycca" target="_blank" rel="noreferrer">{t.instagramLabel} <Instagram size={17} /></a><a className="inline-link light-link" href="https://www.linkedin.com/in/malika-fanyzar-azzahra-49873b292" target="_blank" rel="noreferrer">{t.linkedinLabel} <ArrowUpRight size={17} /></a></div></div></div></section>
      </main>

      <button className={`mobile-scroll-top ${showScrollTop ? "is-visible" : ""}`} type="button" onClick={scrollToTop} aria-label="Scroll back to top"><ArrowUp size={18} /><span>TOP</span></button>
      <footer className="site-footer"><div><Mark /><span>MA // 01</span><span>© 2026 Malika Fanyzar Azzahra · {t.footer}</span></div><p>MA // Information Systems field notes</p><a href="#top" aria-label="Back to top"><ArrowUpRight size={19} /></a></footer>
    </div>
  );
}

function ShieldCheckIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.8 3.2 8 7.5 9.5 4.3-1.5 7.5-4.7 7.5-9.5V6L12 3Z" /><path d="m8.8 12 2.1 2.1 4.4-4.4" /></svg>;
}

function BriefcaseIcon() {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="1" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></svg>;
}
