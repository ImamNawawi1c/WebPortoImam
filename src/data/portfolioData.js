/**
 * Konfigurasi utama portofolio Imam Nawawi.
 *
 * CARA UBAH SEMESTER (KONDISIONAL):
 * - Isi `academic.semester` dengan angka (contoh: 6, 7, 8) -> otomatis tampil "Semester 6" di Hero, Bio, & Pendidikan.
 * - Ubah jadi `null` (atau hapus angkanya) jika sudah lulus -> teks otomatis menyesuaikan tanpa kata semester.
 *
 * CARA PASANG FOTO/SCREENSHOT PROYEK:
 * - Taruh file gambar di folder `public/images/` (contoh: `public/images/dompetku.png`, `public/images/palmguard.png`)
 * - Lalu isi field `image: "/images/dompetku.png"` pada item proyek di bawah.
 */

const academic = {
  campus: "Politeknik Negeri Lhokseumawe (PNL)",
  campusShort: "PNL",
  semester: 6, // <- Ubah angka di sini (misal: 6, 7, 8) atau set null jika sudah lulus
  graduatedLabel: "Alumni Teknologi Informasi",
};

const hasSemester =
  typeof academic.semester === "number" && academic.semester > 0;

const semesterBadgeText = hasSemester
  ? `${academic.campusShort} · Semester ${academic.semester}`
  : `${academic.campusShort} · ${academic.graduatedLabel}`;

const bioIntro = hasSemester
  ? `Saya Imam Nawawi — mahasiswa semester ${academic.semester} ${academic.campus} yang membangun aplikasi web modern dengan pola pikir keamanan sejak baris kode pertama.`
  : `Saya Imam Nawawi — developer lulusan ${academic.campus} yang membangun aplikasi web modern dengan pola pikir keamanan sejak baris kode pertama.`;

export const portfolioData = {
  academic,

  sections: {
    features: true,
    skills: true,
    ethicalHacking: true,
    resume: true,
    portfolio: true,
    testimonial: false,
    pricing: false,
    blog: false,
  },

  profile: {
    brandName: "Imam Nawawi",
    fullName: "Imam Nawawi",
    heroSubtitle: "Cyber Security, Web & Full-Stack Developer.",
    interactiveRoles: [
      {
        label: "Cyber Security",
        headline: "Cyber Security Enthusiast.",
        icon: "shield",
      },
      {
        label: "Web Dev",
        headline: "Web Developer.",
        icon: "code",
      },
      {
        label: "Full-Stack",
        headline: "Full-Stack Developer.",
        icon: "layers",
      },
    ],
    heroBadges: ["Cyber Security & Full-Stack", semesterBadgeText],
    campusShort: semesterBadgeText,
    currentStatus: "Cyber Security & Full-Stack Dev",
    aboutMe: `${bioIntro} Memadukan keahlian Cyber Security dan Full-Stack Development, saya fokus menciptakan sistem digital yang cepat, antarmuka yang interaktif, serta arsitektur kode yang rapi dan tangguh terhadap celah keamanan.`,
    avatarUrl: "/images/imam-portrait.jpg",
    heroImageUrl: "/images/imam-portrait.jpg",
    // Tambahkan foto lain kamu di array ini (cukup isi `src: "/images/foto-2.jpg"`)
    // untuk efek Stacked Deck Shuffle saat foto diklik/digeser!
    heroDeck: [
      {
        id: "portrait-pnl",
        type: "photo",
        src: "/images/imam-portrait.jpg",
        objectPosition: "50% 38%",
        topLabel: semesterBadgeText,
        caption: "Cyber Security & Full-Stack Dev",
      },
      {
        id: "campus-portrait",
        type: "photo",
        src: "/images/imam-campus-portrait.jpg",
        objectPosition: "50% 45%",
        topLabel: "Politeknik Negeri Lhokseumawe",
        caption: "Building Secure Web Applications",
      },
      {
        id: "campus-candid",
        type: "photo",
        src: "/images/imam-campus-candid.jpg",
        objectPosition: "50% 62%",
        topLabel: "Imam Nawawi",
        caption: "Software & Security Enthusiast",
      },
      {
        id: "campus-full",
        type: "photo",
        src: "/images/imam-campus-full.jpg",
        objectPosition: "50% 58%",
        topLabel: "KomitPNL",
        caption: "Full-Stack Web & Digital Forensics",
      },
      {
        id: "silhouette-bluehour",
        type: "photo",
        src: "/images/imam-silhouette.jpg",
        objectPosition: "50% 35%",
        topLabel: "Consistency",
        caption: "Always Learning, Always Building",
      },
    ],
    location: "Indonesia",
    email: "imamnwq07@gmail.com",
    whatsapp: "",
    cvUrl: "",
    socials: {
      github: "https://github.com/ImamNawawi1c",
      instagram: "https://www.instagram.com/imam_nwi07/",
      linkedin: "",
      twitter: "",
    },
  },

  // Fokus Keahlian (What I Do)
  features: {
    subtitle: "Fokus Keahlian",
    title: "Bidang yang Saya Kerjakan",
    items: [
      {
        id: "cyber-security",
        icon: "shield",
        title: "Cyber Security",
        description:
          "Melakukan pengujian keamanan aplikasi web, analisis trafik jaringan, serta penerapan praktik coding aman menggunakan tools standar industri.",
        highlights: [
          "Web Vulnerability Testing & OWASP",
          "Packet & Network Traffic Analysis",
          "Secure Authentication & JWT Hardening",
        ],
        tools: ["Kali Linux", "Burp Suite", "Wireshark", "Metasploit", "OWASP ZAP"],
      },
      {
        id: "web-dev",
        icon: "code",
        title: "Web Development",
        description:
          "Membangun antarmuka website yang responsif, modern, interaktif, dan cepat dengan struktur kode yang rapi serta mudah dikembangkan.",
        highlights: [
          "Responsive UI & Interactive Motion",
          "Modern React / Next.js Architecture",
          "Clean Component & Performance Focus",
        ],
        tools: ["JavaScript", "Next.js", "Bootstrap", "Tailwind CSS", "Git"],
      },
      {
        id: "fullstack",
        icon: "layers",
        title: "Full-Stack Development",
        description:
          "Mengembangkan aplikasi end-to-end mulai dari frontend, backend REST API, manajemen autentikasi, hingga desain database relasional.",
        highlights: [
          "End-to-End Web & Mobile Integration",
          "REST API & Role-Based Access Control",
          "Relational Database Modeling & Query",
        ],
        tools: ["Laravel", "Node.js", "Django", "PostgreSQL", "MySQL"],
      },
    ],
  },

  // Skill diambil langsung dari profil GitHub ImamNawawi1c
  skills: {
    subtitle: "Tech Stack · GitHub ImamNawawi1c",
    title: "Keahlian & Teknologi",
    githubUrl: "https://github.com/ImamNawawi1c",
    categories: [
      {
        key: "cybersecurity",
        label: "Cyber Security",
        items: [
          { name: "Kali Linux", tag: "OS / Pentest" },
          { name: "Burp Suite", tag: "Web Security" },
          { name: "Wireshark", tag: "Network Analysis" },
          { name: "Metasploit", tag: "Exploitation" },
          { name: "OWASP ZAP", tag: "Security Audit" },
          { name: "JWT", tag: "Auth Security" },
        ],
      },
      {
        key: "languages",
        label: "Bahasa Pemrograman",
        items: [
          { name: "JavaScript", tag: "Web / Full-Stack" },
          { name: "PHP", tag: "Backend" },
          { name: "Python", tag: "Scripting / AI" },
          { name: "Java", tag: "OOP / App" },
          { name: "C", tag: "System" },
          { name: "Dart", tag: "Mobile" },
        ],
      },
      {
        key: "frameworks",
        label: "Frameworks & UI",
        items: [
          { name: "Laravel", tag: "PHP Full-Stack" },
          { name: "Next.js", tag: "React Framework" },
          { name: "Node.js", tag: "Runtime" },
          { name: "Django", tag: "Python Web" },
          { name: "Flutter", tag: "Cross-Platform" },
          { name: "Bootstrap", tag: "UI Framework" },
        ],
      },
      {
        key: "databases",
        label: "Database & Tools",
        items: [
          { name: "PostgreSQL", tag: "Relational DB" },
          { name: "MySQL", tag: "Relational DB" },
          { name: "MariaDB", tag: "Relational DB" },
          { name: "Git", tag: "Version Control" },
          { name: "Canva", tag: "Visual Design" },
        ],
      },
    ],
  },

  // Cyber Security Labs — 19 Materi Praktikum Ethical Hacking
  // Tempelkan 1 link FOLDER Google Drive publik (https://drive.google.com/drive/folders/...) di `folderUrl`
  // agar semua 19 laporan PDF langsung bisa dibuka dari satu pintu.
  ethicalHacking: {
    subtitle: "Cyber Security Labs · 19/19 Praktikum Selesai",
    title: "Ethical Hacking Labs",
    safetyNotice:
      "Tautan aman — tombol ini hanya membuka folder laporan PDF (View-Only) di Google Drive. Seluruh praktikum dilakukan secara etis di lingkungan lab legal & terisolasi.",
    folderUrl:
      "https://drive.google.com/drive/folders/1vbsdwzkXXQ8dPn3gQYb3cZM9eswpS-Of?usp=drive_link",
    categories: [
      { key: "recon", label: "Recon & Scanning (1–4)" },
      { key: "sysnet", label: "System & Network (5–11)" },
      { key: "web", label: "Web Security (12–14)" },
      { key: "modern", label: "Wireless, IoT, Cloud & Crypto (15–19)" },
    ],
    modules: [
      {
        no: "01",
        category: "recon",
        title: "Footprinting & Reconnaissance",
        summary:
          "Mengumpulkan informasi awal target (domain, DNS, metadata, dan jejak publik) secara pasif maupun aktif sebelum tahap pengujian keamanan dimulai.",
        tools: ["WHOIS", "nslookup", "theHarvester", "OSINT"],
        reportUrl: "",
      },
      {
        no: "02",
        category: "recon",
        title: "Scanning",
        summary:
          "Memetakan host yang aktif, port yang terbuka, layanan berjalan, serta sistem operasi target untuk menemukan titik potensi celah awal.",
        tools: ["Nmap", "Netdiscover", "Zenmap"],
        reportUrl: "",
      },
      {
        no: "03",
        category: "recon",
        title: "Enumeration",
        summary:
          "Menggali informasi teknis lebih mendalam dari layanan yang terbuka seperti daftar pengguna, share direktori, SNMP, dan banner layanan.",
        tools: ["Enum4linux", "Nmap NSE", "SMBClient"],
        reportUrl: "",
      },
      {
        no: "04",
        category: "recon",
        title: "Vulnerability Analysis",
        summary:
          "Mengidentifikasi, menganalisis, dan memprioritaskan kelemahan keamanan pada sistem maupun layanan berdasarkan tingkat risikonya.",
        tools: ["Nikto", "OpenVAS", "CVE / CVSS"],
        reportUrl: "",
      },
      {
        no: "05",
        category: "sysnet",
        title: "System Hacking",
        summary:
          "Mempelajari tahapan pengujian akses sistem, audit kekuatan autentikasi, privilege escalation, serta langkah pengamanan host di lingkungan lab.",
        tools: ["Hydra", "John the Ripper", "Kali Linux"],
        reportUrl: "",
      },
      {
        no: "06",
        category: "sysnet",
        title: "Malware Threats (Metasploit)",
        summary:
          "Memahami perilaku ancaman malware dan pengujian payload secara terkontrol menggunakan Metasploit Framework untuk mempelajari pola deteksinya.",
        tools: ["Metasploit", "MSFvenom", "Lab VM"],
        reportUrl: "",
      },
      {
        no: "07",
        category: "sysnet",
        title: "Sniffing",
        summary:
          "Menangkap dan menganalisis paket lalu lintas jaringan lokal untuk mendeteksi kebocoran data pada protokol yang belum terenkripsi.",
        tools: ["Wireshark", "TCPdump", "Network Lab"],
        reportUrl: "",
      },
      {
        no: "08",
        category: "sysnet",
        title: "Social Engineering",
        summary:
          "Menganalisis teknik manipulasi psikologis seperti phishing dan pretexting agar mampu merancang edukasi kesadaran keamanan bagi pengguna.",
        tools: ["SET", "Phishing Analysis", "Security Awareness"],
        reportUrl: "",
      },
      {
        no: "09",
        category: "sysnet",
        title: "DoS (Denial of Service)",
        summary:
          "Mempelajari mekanisme serangan pembanjiran trafik terhadap ketersediaan layanan serta strategi mitigasi seperti rate limiting dan filtering.",
        tools: ["Hping3", "Wireshark", "Traffic Monitoring"],
        reportUrl: "",
      },
      {
        no: "10",
        category: "sysnet",
        title: "Session Hijacking",
        summary:
          "Menguji keamanan token sesi dan cookie aplikasi agar tidak mudah dibajak, serta menerapkan flag proteksi seperti HttpOnly, Secure, dan SameSite.",
        tools: ["Burp Suite", "Cookie Analysis", "JWT"],
        reportUrl: "",
      },
      {
        no: "11",
        category: "sysnet",
        title: "Evading IDS, Firewall & Honeypot",
        summary:
          "Memahami cara kerja sistem deteksi intrusi (IDS), firewall, dan honeypot beserta cara memperkuat aturan pertahanan jaringan dari teknik bypass.",
        tools: ["Nmap Evasion", "IDS / Snort", "Firewall Rules"],
        reportUrl: "",
      },
      {
        no: "12",
        category: "web",
        title: "Hacking Web Server",
        summary:
          "Mengaudit konfigurasi web server untuk mendeteksi direktori sensitif, versi layanan usang, serta penerapan hardening HTTP security headers.",
        tools: ["Nikto", "Gobuster", "Curl"],
        reportUrl: "",
      },
      {
        no: "13",
        category: "web",
        title: "Hacking Web Application",
        summary:
          "Pengujian celah keamanan aplikasi web mengacu pada OWASP Top 10 (seperti XSS, broken access control, dan validasi input) beserta cara perbaikannya.",
        tools: ["Burp Suite", "OWASP ZAP", "DVWA"],
        reportUrl: "",
      },
      {
        no: "14",
        category: "web",
        title: "SQL Injection",
        summary:
          "Mengidentifikasi celah injeksi query basis data pada input aplikasi web dan menerapkan pencegahan dengan parameterized query / ORM.",
        tools: ["SQLmap", "Burp Suite", "Prepared Statements"],
        reportUrl: "",
      },
      {
        no: "15",
        category: "modern",
        title: "Hacking Wireless Network",
        summary:
          "Mengevaluasi keamanan jaringan nirkabel (Wi-Fi), enkripsi WPA2/WPA3, serta konfigurasi akses point yang aman dari akses tidak sah.",
        tools: ["Aircrack-ng", "Wireshark", "Wi-Fi Audit"],
        reportUrl: "",
      },
      {
        no: "16",
        category: "modern",
        title: "Hacking Mobile Platform",
        summary:
          "Meninjau permukaan serangan aplikasi dan platform mobile (izin aplikasi, penyimpanan lokal, komunikasi API) untuk membangun aplikasi mobile yang aman.",
        tools: ["ADB", "Static Analysis", "OWASP MASVS"],
        reportUrl: "",
      },
      {
        no: "17",
        category: "modern",
        title: "Hacking IoT",
        summary:
          "Menganalisis keamanan perangkat Internet of Things (IoT), mulai dari port layanan, kredensial bawaan, hingga keamanan protokol komunikasi perangkat.",
        tools: ["Nmap", "Wireshark", "IoT Security Lab"],
        reportUrl: "",
      },
      {
        no: "18",
        category: "modern",
        title: "Cloud Computing",
        summary:
          "Mempelajari risiko misconfiguration layanan cloud, kontrol akses IAM, pengelolaan secrets/environment variables, dan prinsip least privilege.",
        tools: ["IAM Audit", "Cloud Security", "Env Hardening"],
        reportUrl: "",
      },
      {
        no: "19",
        category: "modern",
        title: "Cryptography",
        summary:
          "Memahami penerapan enkripsi simetris & asimetris, hashing password yang aman, tanda tangan digital, serta pengamanan komunikasi berbasis TLS/SSL.",
        tools: ["OpenSSL", "Hashcat", "AES / RSA"],
        reportUrl: "",
      },
    ],
  },

  // Pengalaman, Pendidikan & Prestasi
  resume: {
    subtitle: "Perjalanan, Latar Belakang & Prestasi",
    title: "Pengalaman & Pendidikan",
    experience: [
      {
        title: "Software / Web Developer Intern",
        organization: "PT Informatics Oase",
        location: "Jakarta Selatan",
        period: "Program Magang Industri",
        badge: "Internship",
        description:
          "Berkontribusi dalam pengembangan aplikasi web full-stack, implementasi fitur antarmuka & backend, serta kolaborasi langsung bersama tim engineering di lingkungan industri.",
      },
    ],
    education: [
      {
        title: hasSemester
          ? `Mahasiswa Aktif — Semester ${academic.semester}`
          : academic.graduatedLabel,
        organization: academic.campus,
        location: "Lhokseumawe, Aceh",
        period: hasSemester ? `Semester ${academic.semester}` : "Lulus",
        badge: hasSemester ? `Semester ${academic.semester}` : "Alumni",
        description:
          "Mendalami rekayasa perangkat lunak, pengembangan web full-stack, pengolahan citra digital, jaringan komputer, dan keamanan siber melalui praktikum serta proyek terapan.",
      },
    ],
    achievements: [
      {
        id: "finalis-ai-coding-dashboard-2026",
        title: "Finalis — AI & Coding Dashboard Challenge",
        projectName: "Paradoks Mesuji",
        event: "Festival dan Expo Sains Data Tingkat Nasional Tahun 2026",
        organizer:
          "Himpunan Mahasiswa Program Studi Sains Data, Fakultas Sains dan Teknologi, UIN Raden Intan Lampung",
        location: "Bandar Lampung",
        date: "22 Desember 2026",
        badge: "Finalis · Nasional",
        certificateNo: "21.209/A-1/FEST-DATA/HIMASDA/XII/2026",
        certificateImage: "/images/cert-finalis-ai-dashboard-2026.jpg",
        description:
          "Meraih predikat Finalis pada kompetisi AI & Coding Dashboard Challenge melalui proyek \"Paradoks Mesuji\" dalam rangkaian kegiatan Festival dan Expo Sains Data Tingkat Nasional Tahun 2026, mewakili Politeknik Negeri Lhokseumawe.",
      },
      {
        id: "finalis-playit-polinema-2026",
        title: "Finalis Top 10 — Play IT! PLUS Hackathon Deeptech",
        projectName: "FarmaSight",
        event:
          "Kompetisi Nasional Play IT! PLUS Hackathon Deeptech (Tahap 2)",
        organizer: "Politeknik Negeri Malang (JTI · Ditjen Risbang · LPDP)",
        location: "Malang",
        date: "24 Oktober – 10 November 2026",
        badge: "Finalis Top 10 · Nasional",
        certificateNo: "38524/PL2.1/KM/2026",
        certificateImage: "/images/cert-finalis-playit-polinema-2026.jpg",
        description:
          "Meraih predikat Finalis Top 10 pada Kompetisi Nasional Play IT! PLUS Hackathon Deeptech yang diselenggarakan oleh Politeknik Negeri Malang melalui proyek \"FarmaSight\" bersama Tim Kom IT Man, mewakili Politeknik Negeri Lhokseumawe.",
      },
    ],
  },

  // Featured Projects (3 proyek utama tampil default, sisanya via tombol "Lihat Proyek Lainnya")
  portfolio: {
    subtitle: "Karya & Implementasi",
    title: "Featured Projects",
    githubUrl: "https://github.com/ImamNawawi1c?tab=repositories",
    items: [
      {
        id: "dompetku",
        title: "DompetKu",
        badge: "Personal Finance PWA",
        badgeTone: "cobalt", // cobalt | cyan | indigo
        year: "Jan 2027",
        mockupType: "finance",
        image: "/images/dompetku/slide-1-cover.jpg",
        logo: "/images/dompetku-logo.png",
        gallery: [
          {
            src: "/images/dompetku/slide-1-cover.jpg",
            caption:
              "DompetKu v2 — Multi-Dompet, Batas Aman Harian & Glass PWA",
          },
          {
            src: "/images/dompetku/slide-2-beranda.png",
            caption:
              "Beranda Glassmorphism, Kartu Saku 3D & Saldo Multi-Dompet (BSI, Bank Aceh, BSN, BRI, DANA)",
          },
          {
            src: "/images/dompetku/slide-3-analitik.png",
            caption:
              "Grafik Tren Pengeluaran, Porsi per Kategori & Arus Kas per Dompet",
          },
          {
            src: "/images/dompetku/slide-4-riwayat.png",
            caption:
              "Riwayat Transaksi, Filter Bank/E-Money, Transfer & Kalender Interaktif",
          },
        ],
        shortDescription:
          "Progressive Web App (PWA) manajemen multi-dompet Bank & E-Money, batas aman harian, dan analitik keuangan.",
        description:
          "DompetKu adalah Progressive Web App (PWA) manajemen keuangan personal berbasis Django & Python dengan antarmuka Glassmorphism. Mendukung saldo terpisah lintas rekening bank & e-money (Tunai, BSI, Bank Aceh, BSN, BRI, DANA, ShopeePay, GoPay, OVO), transfer antar dompet, kartu saku 3D interaktif, kalkulator otomatis batas aman pengeluaran harian, 2 mode hapus transaksi, pencatatan hutang-piutang, serta analitik grafik tren & kalender interaktif.",
        techStack: ["Django", "Python", "JavaScript", "Chart.js", "PWA"],
        repoUrl: "https://github.com/ImamNawawi1c/DompetKu",
        liveUrl: "https://dompetku100.pythonanywhere.com/",
      },
      {
        id: "palm-guard",
        title: "Palm Guard",
        badge: "AgriTech AI",
        badgeTone: "cyan",
        year: "Des 2026",
        mockupType: "agritech",
        image: "/images/palmguard.png",
        shortDescription:
          "Sistem identifikasi dan klasifikasi jenis penyakit daun kelapa sawit berbasis Pengolahan Citra Digital & Python.",
        description:
          "Palm Guard adalah aplikasi Desktop AI berbasis Pengolahan Citra Digital (CLAHE, Segmentasi HSV, Morfologi) dan CNN MobileNetV2 Transfer Learning untuk mendeteksi serta mengklasifikasikan penyakit daun kelapa sawit secara otomatis.",
        techStack: ["Python", "CNN MobileNetV2", "OpenCV / PCD", "Tkinter"],
        repoUrl: "https://github.com/ImamNawawi1c/PalmGuard",
        liveUrl: "",
      },
      {
        id: "farmasight",
        title: "FarmaSight",
        badge: "Finalis Top 10",
        badgeTone: "cyan",
        year: "Nov 2026",
        mockupType: "datascience",
        image: "/images/farmasight-cover.svg",
        shortDescription:
          "AI peringatan dini kekosongan obat FKTP berbasis prediksi kebutuhan 14 hari, sinyal cuaca BMKG, dan PWA offline.",
        description:
          "FarmaSight adalah sistem AI Stock Intelligence untuk Fasilitas Kesehatan Tingkat Pertama (FKTP) karya Tim Kom IT Man (Finalis Top 10 Play IT! PLUS Hackathon Deeptech — Politeknik Negeri Malang 2026). Dibangun dengan Laravel 13, React + Inertia.js, dan PWA, mencakup 6 modul utama: Ringkasan Stok, Prediksi Kekosongan 14 Hari, Peringatan Cuaca BMKG, Saran Pemesanan (human-in-the-loop), Analisis Keterkaitan Obat, dan Simulasi Backtest.",
        techStack: ["Laravel 13", "React", "Inertia.js", "PWA · BMKG"],
        repoUrl: "",
        liveUrl: "",
      },
      {
        id: "paradoks-mesuji",
        title: "Paradoks Mesuji",
        badge: "Finalis Nasional",
        badgeTone: "indigo",
        year: "Des 2026",
        mockupType: "datascience",
        image: "/images/paradoks-mesuji-cover.svg",
        shortDescription:
          "Dashboard interaktif ketimpangan pendidikan 15 kab/kota Lampung berbasis data BPS 2015–2026 & K-Means clustering.",
        description:
          "Paradoks Mesuji adalah dashboard analitik & cerita data interaktif karya Tim KomitPNL (Finalis AI & Coding Dashboard Challenge — Festival & Expo Sains Data Nasional 2026). Menganalisis paradoks Kabupaten Mesuji yang memiliki angka kemiskinan terendah di Lampung namun capaian pendidikan (RLS, HLS, IPM) tertinggal, menggunakan pipeline Python (korelasi Spearman & K-Means 8 variabel z-score) dan visualisasi Apache ECharts di atas Next.js.",
        techStack: ["Next.js", "TypeScript", "Python", "Apache ECharts"],
        repoUrl: "",
        liveUrl: "https://amirullah310.github.io/paradoks-mesuji/",
      },
      {
        id: "crime-alert",
        title: "Crime Alert",
        badge: "Public Safety Web",
        badgeTone: "cobalt",
        year: "Des 2025",
        mockupType: "safety",
        image: "/images/crime-alert-cover.svg",
        shortDescription:
          "Platform pelaporan insiden komunitas & pusat kendali analitik kepolisian berbasis Laravel 12, Chart.js, dan DomPDF.",
        description:
          "Crime Alert adalah platform web full-stack pelaporan dan analisis kejahatan komunitas berbasis Laravel 12 (dirilis 18 Desember 2025). Menyediakan dua portal terpisah: Warga dapat mengirim laporan insiden secara cepat & rahasia serta memantau status penanganan real-time; Admin Kepolisian dilengkapi Pusat Kendali, filter server-side, penugasan petugas dinamis, grafik tren 12 bulan & kategori (Chart.js), serta cetak laporan resmi PDF (DomPDF).",
        techStack: ["Laravel 12", "Tailwind CSS", "Alpine.js", "Chart.js"],
        repoUrl: "https://github.com/ImamNawawi1c/crime-alert",
        liveUrl: "",
      },
      {
        id: "tabah-elektronik",
        title: "Tabah Elektronik",
        badge: "E-Commerce & Admin",
        badgeTone: "indigo",
        year: "Des 2026",
        mockupType: "ecommerce",
        image: "",
        shortDescription:
          "Web app katalog stok barang elektronik real-time, integrasi pesanan WhatsApp, panel admin, dan buku kas harian.",
        description:
          "Aplikasi web e-commerce & manajemen toko untuk Tabah Elektronik menggunakan Next.js App Router, Tailwind CSS, dan SQLite. Dilengkapi katalog stok aktif, tombol pesan WhatsApp otomatis, panel admin terenkripsi, serta pencatatan penjualan & buku kas harian.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS", "SQLite"],
        repoUrl: "https://github.com/ImamNawawi1c/TabahElektronik",
        liveUrl: "",
      },
    ],
  },

  footer: {
    tagline:
      "Cyber Security, Web & Full-Stack Developer — membangun aplikasi web yang cepat, bersih, dan aman.",
    copyrightName: "Imam Nawawi",
  },
};
