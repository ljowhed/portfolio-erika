export const portfolioData = {
  // =========================================================================
  // 1. VERSI BAHASA INDONESIA (ID)
  // =========================================================================
  id: {
    // Menu Navigasi & Label Umum
    nav: {
      about: "Tentang",
      education: "Pendidikan",
      skills: "Keahlian",
      experience: "Pengalaman",
      projects: "Proyek",
      certificates: "Sertifikat",
      contact: "Kontak",
      downloadCv: "Unduh CV",
    },

    // Judul & Subjudul Section
    sections: {
      educationTitle: "Riwayat",
      educationHighlight: "Pendidikan",
      educationSubtitle: "Latar belakang akademis dan fokus studi saya.",

      skillsTitle: "Keahlian &",
      skillsHighlight: "Teknologi",
      skillsSubtitle: "Teknologi dan tools yang sering saya gunakan dalam pengembangan proyek.",

      experienceTitle: "Pengalaman",
      experienceHighlight: "Saya",
      experienceSubtitle: "Jejak pengalaman profesional kerja, magang, dan aktivitas organisasi.",
      tabInternship: "Pengalaman Kerja & Profesional",
      tabOrganization: "Pengalaman Organisasi",

      projectsTitle: "Proyek",
      projectsHighlight: "Pilihan",
      projectsSubtitle: "Kumpulan aplikasi web dan proyek nyata yang telah saya bangun.",
      liveDemo: "Live Demo",
      sourceCode: "Kode Sumber",

      certificatesTitle: "Sertifikat &",
      certificatesHighlight: "Lisensi",
      certificatesSubtitle: "Kredensial dan sertifikasi resmi yang telah saya selesaikan.",
      viewFull: "Klik untuk memperbesar",
      verifyCredential: "Verifikasi Kredensial",
      issuedAt: "Diterbitkan",

      footerTagline: "Membangun web yang interaktif, bersih, dan ramah pengguna.",
      rightsReserved: "Hak cipta dilindungi undang-undang.",
      builtWith: "Dibangun menggunakan",
    },

    // Data Pribadi & Hero Section
    personal: {
      name: "Erika Zahrania",
      role: "Frontend Developer",
      Status: "Siap Bekerja (Open to Work)",
      greeting: "Halo, Saya",
      shortBio: "Hi, saya Erika Zahrania, seorang Frontend Developer dengan pengalaman langsung dalam membangun dan memelihara antarmuka aplikasi web untuk berbagai proyek klien. Saya terbiasa mengubah kebutuhan bisnis menjadi tampilan yang rapi, responsif, dan mudah digunakan, serta berintegrasi dengan REST API yang dikembangkan oleh tim backend. Saya telah menggunakan berbagai teknologi seperti Vue 3, Nuxt 3, Tailwind CSS, Nuxt UI, Pinia, Zod, Chart.js, dan Syncfusion EJ2, dengan pengalaman dalam integrasi API, validasi form, manajemen state, serta pengembangan dashboard dan komponen data yang interaktif. Melalui pengalaman di beberapa proyek, saya berkontribusi dalam pengembangan fitur, perbaikan bug, troubleshooting, dan pemeliharaan aplikasi production. Saya senang memecahkan masalah, berkolaborasi dalam tim, mempelajari teknologi baru, dan membangun solusi praktis yang menjawab kebutuhan pengguna dan bisnis. Saya adaptif, kolaboratif, dan nyaman bekerja dalam lingkungan tim.",
      email: "erikazahrania@gmail.com",
      cvLink: "/resume.pdf",
      avatarUrl: "/images/profile.png",
      contactButton: "Hubungi Saya",
      roles: [
        "Frontend Developer",
        "Vue.js & Nuxt.js Specialist",
        "Tailwind CSS & UI Designer",
        "Software Engineer Enthusiast"
      ],
      socialLinks: {
        github: "https://github.com/ljowhed",
        linkedin: "https://linkedin.com/in/erika-zahrania",
        whatsapp: "https://wa.me/628xxxxxxxxxx",
      },
    },

    // Riwayat Pendidikan
    education: [
      {
        id: 1,
        school: "Universitas Pembangunan Nasional Veteran Jakarta",
        degree: "Ahli Madya Komputer (Amd.Kom)",
        major: "Sistem Informasi",
        gpa: "IPK: 3.84 / 4.00",
        period: "2023 - 2026",
        description: "Fokus mendalami pengembangan aplikasi web, struktur data, algoritma pemrograman, perancangan basis data, dan rekayasa perangkat lunak.",
      },
    ],

    // Keahlian & Bahasa Pemrograman
    skills: [
      {
        category: "Bahasa Pemrograman",
        items: ["JavaScript", "TypeScript", "HTML5", "CSS3", "PHP", "JSON"],
      },
      {
        category: "Framework & Library",
        items: ["Nuxt 3", "Nuxt 4", "Nuxt UI", "Vue.js 3", "Tailwind CSS", "Vite", "Pinia", "Vue Router", "Chart.js", "Zod", "Syncfusion EJ2"],
      },
      {
        category: "Tools & Ekosistem",
        items: ["Git & GitHub", "VS Code", "Figma", "Postman", "NPM", "Axios", "REST API"],
      },
    ],

    // Pengalaman Kerja & Profesional (4 Item)
    internships: [
      {
        id: 1,
        role: "Frontend Developer (Freelance)",
        company: "PT Suitmedia Kreasi Indonesia",
        period: "Des 2025 - Sekarang",
        type: "Freelance",
        image: "/images/experience/suitmedia1.jpeg",
        description: "Melanjutkan kontribusi secara profesional setelah program magang untuk membangun dan memelihara aplikasi web klien. Bertanggung jawab dalam pengembangan antarmuka pengguna yang responsif, integrasi REST API, perbaikan bug, troubleshooting, dan memastikan standar performa aplikasi tetap optimal.",
        skills: ["Vue.js", "Nuxt.js", "Tailwind CSS", "TypeScript", "REST API", "Git"],
      },
      {
        id: 2,
        role: "Frontend Developer Intern",
        company: "PT Suitmedia Kreasi Indonesia",
        period: "Agu 2025 - Des 2025",
        type: "Magang Berdampak (MSIB)",
        image: "/images/experience/suitmedia.jpg",
        description: "Mengikuti program Magang Berdampak selama 6 bulan, berkontribusi aktif dalam tim rekayasa perangkat lunak untuk mengimplementasikan desain UI/UX menjadi komponen web interaktif, mengintegrasikan API backend, serta berkolaborasi dalam alur kerja Agile bersama tim pengembang.",
        skills: ["Vue.js", "Tailwind CSS", "REST API", "Agile / Scrum", "Git Collaboration"],
      },
      {
        id: 3,
        role: "Public Relations Specialist",
        company: "Divisi Hubungan Masyarakat & Publikasi",
        period: "2024 - 2025",
        type: "Pekerjaan Profesional",
        image: "/images/experience/pr.png",
        description: "Bertanggung jawab dalam membangun dan memelihara hubungan eksternal dengan mitra, mengelola komunikasi publik, menyusun rilis pers/publikasi media, serta menjadi perwakilan resmi dalam menjalin kolaborasi dan penyampaian informasi strategis.",
        skills: ["Public Relations", "Komunikasi Strategis", "Media Relations", "Negosiasi & Networking", "Manajemen Reputasi"],
      },
      {
        id: 4,
        role: "Asisten Dosen Praktikum Basis Data",
        company: "Laboratorium Komputer & Basis Data UPNVJ",
        period: "Feb 2025 - Jun 2025",
        type: "Asisten Akademik (Teaching Assistant)",
        image: "/images/experience/asdos.png",
        description: "Membimbing mahasiswa dalam sesi praktikum laboratorium Basis Data. Bertanggung jawab mengajarkan konsep perancangan pemodelan data (ERD), normalisasi tabel, penulisan query SQL kompleks (DDL, DML, DQL), memandu sesi tanya jawab teknis, serta mengevaluasi tugas dan ujian praktikum mahasiswa.",
        skills: ["SQL", "Database Design (ERD)", "MySQL / PostgreSQL", "Mentoring", "Komunikasi Teknis"],
      },
    ],

    // Pengalaman Organisasi (3 Item)
    organizations: [
      {
        id: 1,
        role: "Kepala Departemen Seni & Olahraga (Seniora)",
        organization: "Himpunan Mahasiswa / Organisasi Kampus",
        period: "2025 - 2026",
        image: "/images/experience/org-1.png",
        description: "Memimpin seluruh anggota departemen dalam merancang, mengarahkan, dan mengeksekusi program kerja strategis di bidang seni dan keolahragaan. Bertanggung jawab atas manajemen tim, evaluasi kinerja, serta keberhasilan kegiatan skala kampus.",
        skills: ["Kepemimpinan (Leadership)", "Manajemen Tim", "Strategic Planning", "Problem Solving"],
      },
      {
        id: 2,
        role: "Project Officer (PO) & Staff Acara (MC / Moderator)",
        organization: "Kepanitiaan Lomba Nasional & Acara Kampus",
        period: "2024 - 2025",
        image: "/images/experience/org-2.png",
        description: "Bertindak sebagai Project Officer (Ketua Pelaksana) yang memimpin dan mengoordinasikan seluruh divisi dalam menyelenggarakan kompetisi berskala nasional. Sering dipercaya sebagai Master of Ceremony (MC) dan Moderator pada berbagai seminar resmi, serta aktif sebagai staff konseptor acara.",
        skills: ["Project Management", "Public Speaking", "Master of Ceremony (MC)", "Event Coordination"],
      },
      {
        id: 3,
        role: "Staff Departemen Seni & Olahraga",
        organization: "Himpunan Mahasiswa / Organisasi Kampus",
        period: "2024 - 2025",
        image: "/images/experience/org-3.png",
        description: "Berkontribusi aktif dalam perencanaan dan pelaksanaan program kerja departemen, menjalin komunikasi antar anggota, serta mendukung kelancaran operasional berbagai kompetisi dan kegiatan kesenian mahasiswa.",
        skills: ["Kerja Sama Tim", "Event Execution", "Komunikasi", "Adaptabilitas"],
      },
    ],

    // Daftar Proyek Lengkap (6 Proyek Nyata)
      projects: [
      // 1. SUPER SPORT ARENA - MERCHANT SITE
      {
        id: 1,
        title: "Super Sport Arena — Merchant Portal",
        description: "Mengembangkan platform web merchant yang mencakup fitur Schedule Board, Booking Management, Order Settings, Membership Management, Laporan Pesanan, Promosi, dan Transaksi Saldo. Bertanggung jawab dalam integrasi REST API serta pengujian SIT/UAT dan troubleshooting.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "REST API", "SIT / UAT"],
        image: "/images/projects/merchant.png",
        liveDemoUrl: "https://dev-merchant.sier.id/auth/login",
        githubUrl: "",
        featured: true,
      },

      // 2. SUPER SPORT ARENA - LANDING / CUSTOMER SITE
      {
        id: 2,
        title: "Super Sport Arena — Web Portal",
        description: "Menerjemahkan desain UI/UX dari Figma menjadi web portal & landing page yang responsif dan interaktif menggunakan Vue.js & Nuxt.js. Membangun reusable components dan mengintegrasikan antarmuka dengan layanan backend/API untuk konten dinamis.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "Figma Slicing", "REST API"],
        image: "/images/projects/landing.png",
        liveDemoUrl: "https://dev-ssa.sier.id/id",
        githubUrl: "",
        featured: true,
      },

      // 3. SDH ENROLLMENT ADMIN PORTAL
      {
        id: 3,
        title: "Sekolah Dian Harapan (SDH) — Enrollment Admin Portal",
        description: "Mengembangkan portal admin pendaftaran (enrollment) Sekolah Dian Harapan (SDH). Mencakup pengelolaan data calon siswa, verifikasi dokumen pendaftaran, alur tahapan seleksi masuk, serta integrasi data pendaftaran berbasis REST API.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "REST API", "RBAC"],
        image: "/images/projects/sdh.png",
        liveDemoUrl: "https://sdh-enrollment-admin.suitdev.com/login",
        githubUrl: "",
        featured: true,
      },

      // 4. ICLUS - WEB PORTAL
      {
        id: 4,
        title: "Iclus — Web Portal",
        description: "Mengembangkan antarmuka web Iclus dengan arsitektur komponen modular dan reusable menggunakan Vue.js dan Nuxt.js. Menerjemahkan rancangan desain Figma secara presisi (pixel-perfect), memastikan performa tinggi, dan integrasi API dinamis.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "REST API"],
        image: "/images/projects/iclus.png",
        liveDemoUrl: "https://iclus-frontend.suitdev.com/id",
        githubUrl: "",
        featured: false,
      },

      // 5. DASHBOARD REKRUTMEN KARYAWAN (ATS)
      {
        id: 5,
        title: "Dashboard Rekrutmen Karyawan",
        description: "Membangun antarmuka dashboard Applicant Tracking System (ATS). Mencakup fitur pemantauan alur rekrutmen kandidat, manajemen tahapan seleksi, tabel data pelamar dinamis, form evaluasi, serta visualisasi data analitik rekrutmen.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "Pinia", "REST API", "Data Table"],
        image: "/images/projects/dashboard.png",
        liveDemoUrl: "https://dashboard-rekurtment.vercel.app/dashboard",
        githubUrl: "",
        featured: true,
      },

      // 6. SMART RECRUITMENT PLATFORM
      {
        id: 6,
        title: "Smart Recruitment Platform",
        description: "Platform web rekrutmen terintegrasi untuk mempermudah proses penyaringan dan seleksi pelamar secara efisien dengan navigasi responsif, manajemen data pelamar, dan integrasi API yang seamless.",
        techStack: ["Vue.js", "Tailwind CSS", "REST API", "State Management"],
        image: "/images/projects/smart.png",
        liveDemoUrl: "https://smart-recruitment-gilt.vercel.app/",
        githubUrl: "",
        featured: false,
      },

      // 7. UPNEXT
      {
        id: 7,
        title: "UpNext — Web App",
        description: "Aplikasi web modern yang dikembangkan dengan fokus pada pengalaman pengguna yang dinamis, tata letak antarmuka yang bersih dan responsif, serta performa rendering yang cepat.",
        techStack: ["Vue.js", "Tailwind CSS", "REST API", "Responsive Web"],
        image: "/images/projects/upnext.png",
        liveDemoUrl: "https://upnext-eta.vercel.app/",
        githubUrl: "",
        featured: false,
      },

      // 8. INTERACTIVE PORTFOLIO (Opsional / Tetap dipertahankan)
      {
        id: 8,
        title: "Erika Zahrania — Interactive Portfolio",
        description: "Website portofolio pribadi modern dan dinamis dengan dukungan dwibahasa (ID & EN), animasi interaktif Animate On Scroll (AOS), preview gambar, dan desain responsif berbasis Vue 3 dan Tailwind CSS.",
        techStack: ["Vue.js 3", "Tailwind CSS", "TypeScript", "Vite", "AOS"],
        image: "/images/projects/portfolio.png",
        liveDemoUrl: "",
        githubUrl: "https://github.com/erikazahrania/erika-portfolio",
        featured: true,
      },
    ],
    // Sertifikat & Lisensi
     // Sertifikat & Lisensi
    certificates: [
      // 1. IT SPECIALIST - DATA ANALYTICS
      {
        id: 1,
        title: "IT Specialist — Data Analytics",
        issuer: "Certiport & Pearson VUE",
        issueDate: "Desember 2024",
        credentialUrl: "https://verify.certiport.com", // Kode: uuDv-XaAR
        image: "/images/certificates/cert-its-data-analytics.jpg",
      },

      // 2. IBM SKILLSBUILD
      {
        id: 2,
        title: "IBM Granite Models for Software Development (MDL-567)",
        issuer: "IBM SkillsBuild",
        issueDate: "Oktober 2025",
        credentialUrl: "",
        image: "/images/certificates/cert-ibm-granite.png",
      },

      // 3. CERTIFICATE OF EMPLOYMENT - SUITMEDIA
      {
        id: 3,
        title: "Certificate of Employment — Frontend Developer Intern",
        issuer: "PT Suitmedia Kreasi Indonesia",
        issueDate: "Desember 2025",
        credentialUrl: "",
        image: "/images/certificates/cert-suitmedia-employment.jpg",
      },

      // 4. MAGANG BERDAMPAK KEMENDIKBUD
      {
        id: 4,
        title: "Sertifikat Kepesertaan Magang Berdampak",
        issuer: "Kemendikbudristek & Diktisaintek Berdampak",
        issueDate: "2025",
        credentialUrl: "",
        image: "/images/certificates/cert-magang-berdampak.jpg",
      },

      // 5. WADHWANI FOUNDATION
      {
        id: 5,
        title: "21st Century Employability Skills Program — Advanced",
        issuer: "Wadhwani Foundation",
        issueDate: "Maret 2024",
        credentialUrl: "https://opportunity.wfglobal.org",
        image: "/images/certificates/cert-wadhwani-skills.png",
      },

      // 6. ASISTEN PRAKTIKUM BASIS DATA
      {
        id: 6,
        title: "Sertifikat Asisten Praktikum Basis Data",
        issuer: "Fakultas Ilmu Komputer, UPN \"Veteran\" Jakarta",
        issueDate: "Juli 2025",
        credentialUrl: "",
        image: "/images/certificates/cert-asdos-basis-data.jpg",
      },
    ],
  },


  // =========================================================================
  // 2. VERSI BAHASA INGGRIS (EN)
  // =========================================================================
  en: {
    // Navigation Menu & General Labels
    nav: {
      about: "About",
      education: "Education",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
      downloadCv: "Download CV",
    },

    // Section Titles & Subtitles
    sections: {
      educationTitle: "Academic",
      educationHighlight: "Education",
      educationSubtitle: "My educational background and academic journey.",

      skillsTitle: "Skills &",
      skillsHighlight: "Technologies",
      skillsSubtitle: "Technologies and tools I actively use in web development.",

      experienceTitle: "My",
      experienceHighlight: "Experience",
      experienceSubtitle: "Track record of professional work, internships, and organizational leadership.",
      tabInternship: "Work & Professional Experience",
      tabOrganization: "Organization Experience",

      projectsTitle: "Featured",
      projectsHighlight: "Projects",
      projectsSubtitle: "A collection of web applications and production projects I have built.",
      liveDemo: "Live Demo",
      sourceCode: "Source Code",

      certificatesTitle: "Certificates &",
      certificatesHighlight: "Licenses",
      certificatesSubtitle: "Official certifications and verified learning credentials.",
      viewFull: "Click to preview full size",
      verifyCredential: "Verify Credential",
      issuedAt: "Issued",

      footerTagline: "Building clean, interactive, and user-friendly web experiences.",
      rightsReserved: "All rights reserved.",
      builtWith: "Built with",
    },

    // Personal Info & Hero Section
    personal: {
      name: "Erika Zahrania",
      role: "Frontend Developer",
      Status: "Open to Work",
      greeting: "Hello, I am",
      shortBio: "Hi, I am Erika Zahrania, a Frontend Developer with hands-on experience in building and maintaining web application interfaces for diverse client projects. I excel at transforming business requirements into clean, responsive, and user-friendly interfaces, integrated with REST APIs developed by backend teams. My tech stack includes Vue 3, Nuxt 3, Tailwind CSS, Nuxt UI, Pinia, Zod, Chart.js, and Syncfusion EJ2, with strong proficiency in API integration, form validation, state management, and interactive data dashboards. Across several projects, I have contributed to feature development, bug fixes, troubleshooting, and production application maintenance. I am passionate about problem-solving, collaborating in teams, learning emerging technologies, and delivering practical solutions that satisfy user and business needs. Adaptable, collaborative, and thrives in team environments.",
      email: "erikazahrania@gmail.com",
      cvLink: "/resume.pdf",
      avatarUrl: "/images/profile.png",
      contactButton: "Get in Touch",
      roles: [
        "Frontend Developer",
        "Vue.js & Nuxt.js Specialist",
        "Tailwind CSS & UI Designer",
        "Software Engineer Enthusiast"
      ],
      socialLinks: {
        github: "https://github.com/ljowhed",
        linkedin: "https://linkedin.com/in/erika-zahrania",
        whatsapp: "https://wa.me/628xxxxxxxxxx",
      },
    },

    // Education History
    education: [
      {
        id: 1,
        school: "Universitas Pembangunan Nasional Veteran Jakarta",
        degree: "Associate Degree of Computer Science (Amd.Kom)",
        major: "Information Systems",
        gpa: "IPK: 3.84 / 4.00",
        period: "2023 - 2026",
        description: "Specializing in web application development, data structures, programming algorithms, database modeling, and software engineering methodologies.",
      },
    ],

    // Skills & Programming Languages
    skills: [
      {
        category: "Programming Languages",
        items: ["JavaScript", "TypeScript", "HTML5", "CSS3", "PHP", "JSON"],
      },
      {
        category: "Frameworks & Libraries",
        items: ["Nuxt 3", "Nuxt 4", "Nuxt UI", "Vue.js 3", "Tailwind CSS", "Vite", "Pinia", "Vue Router", "Chart.js", "Zod", "Syncfusion EJ2"],
      },
      {
        category: "Tools & Environment",
        items: ["Git & GitHub", "VS Code", "Figma", "Postman", "NPM", "Axios", "REST API"],
      },
    ],

    // Work & Professional Experience (4 Items)
    internships: [
      {
        id: 1,
        role: "Frontend Developer (Freelance)",
        company: "PT Suitmedia Kreasi Indonesia",
        period: "Dec 2025 - Present",
        type: "Freelance",
        image: "/images/experience/suitmedia1.jpeg",
        description: "Continued professional contributions after completing the internship program to build and maintain client web applications. Responsible for developing responsive user interfaces, REST API integration, bug troubleshooting, and ensuring optimal web application performance.",
        skills: ["Vue.js", "Nuxt.js", "Tailwind CSS", "TypeScript", "REST API", "Git"],
      },
      {
        id: 2,
        role: "Frontend Developer Intern",
        company: "PT Suitmedia Kreasi Indonesia",
        period: "Aug 2025 - Dec 2025",
        type: "Magang Berdampak (MSIB)",
        image: "/images/experience/suitmedia.jpg",
        description: "Participated in the 6-month Magang Berdampak program, actively contributing to the software engineering team by slicing UI/UX designs into interactive web components, integrating backend APIs, and collaborating within Agile workflows alongside cross-functional developers.",
        skills: ["Vue.js", "Tailwind CSS", "REST API", "Agile / Scrum", "Git Collaboration"],
      },
      {
        id: 3,
        role: "Public Relations Specialist",
        company: "Public Relations & Media Division",
        period: "2024 - 2025",
        type: "Professional Role",
        image: "/images/experience/pr.png",
        description: "Responsible for building and maintaining external partnerships, managing public communication, drafting official press releases, and serving as the primary liaison for institutional collaborations and strategic information delivery.",
        skills: ["Public Relations", "Strategic Communication", "Media Relations", "Negotiation & Networking", "Brand Reputation"],
      },
      {
        id: 4,
        role: "Database Laboratory Teaching Assistant",
        company: "Computer & Database Laboratory UPNVJ",
        period: "Feb 2025 - Jun 2025",
        type: "Academic Teaching Assistant",
        image: "/images/experience/asdos.png",
        description: "Guided undergraduate students during hands-on Database laboratory practicum sessions. Responsible for teaching relational database design (ERD), table normalization, complex SQL querying (DDL, DML, DQL), mentoring technical problem-solving, and assessing practicum assignments and examinations.",
        skills: ["SQL", "Database Design (ERD)", "MySQL / PostgreSQL", "Mentoring", "Technical Communication"],
      },
    ],

    // Organizational Experience (3 Items)
    organizations: [
      {
        id: 1,
        role: "Head of Arts & Sports Department (Seniora)",
        organization: "Student Executive Board / Organization",
        period: "2025 - 2026",
        image: "/images/experience/org-1.png",
        description: "Leading department members in planning, directing, and executing strategic initiatives in arts and sports. Responsible for overall team management, performance evaluation, and cross-division alignment for campus-wide events.",
        skills: ["Leadership", "Team Management", "Strategic Planning", "Problem Solving"],
      },
      {
        id: 2,
        role: "Project Officer (PO) & Event Staff (MC / Moderator)",
        organization: "National Competition Committee & Campus Events",
        period: "2024 - 2025",
        image: "/images/experience/org-2.png",
        description: "Served as Project Officer leading all divisions in executing a prestigious national-level competition. Regularly entrusted as Master of Ceremony (MC) and Moderator for official university seminars and workshops, with deep involvement in event concept design.",
        skills: ["Project Management", "Public Speaking", "Master of Ceremony (MC)", "Event Coordination"],
      },
      {
        id: 3,
        role: "Staff of Arts & Sports Department",
        organization: "Student Executive Board / Organization",
        period: "2024 - 2025",
        image: "/images/experience/org-3.png",
        description: "Actively contributed to the planning and execution of departmental programs, facilitated member communication, and supported field operations during university art and sports championships.",
        skills: ["Team Collaboration", "Event Execution", "Effective Communication", "Adaptability"],
      },
    ],

    projects: [
      // 1. SUPER SPORT ARENA - MERCHANT SITE
      {
        id: 1,
        title: "Super Sport Arena — Merchant Portal",
        description: "Developed and implemented comprehensive merchant-side features, including Schedule Board, Booking Management, Order Settings, Membership Management, Order Reports, Promotions, and Balance Transactions. Integrated REST APIs, conducted SIT & UAT, and executed troubleshooting.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "REST API", "SIT / UAT"],
        image: "/images/projects/merchant.png",
        liveDemoUrl: "https://dev-merchant.sier.id/auth/login",
        githubUrl: "",
        featured: true,
      },

      // 2. SUPER SPORT ARENA - WEB PORTAL
      {
        id: 2,
        title: "Super Sport Arena — Web Portal",
        description: "Translated UI/UX designs from Figma into a complete responsive web portal and landing page using Vue.js and Nuxt.js. Implemented modular reusable components, responsive layouts, and integrated frontend interfaces with backend API services.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "Figma Slicing", "REST API"],
        image: "/images/projects/landing.png",
        liveDemoUrl: "https://dev-ssa.sier.id/id",
        githubUrl: "",
        featured: true,
      },

      // 3. SDH ENROLLMENT ADMIN PORTAL
      {
        id: 3,
        title: "Sekolah Dian Harapan (SDH) — Enrollment Admin Portal",
        description: "Developed the student enrollment admin portal for Sekolah Dian Harapan (SDH). Features include applicant data verification, admission stages tracking, document validation, and secure REST API data integration.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "REST API", "RBAC"],
        image: "/images/projects/sdh.png",
        liveDemoUrl: "https://sdh-enrollment-admin.suitdev.com/login",
        githubUrl: "",
        featured: true,
      },

      // 4. ICLUS - WEB PORTAL
      {
        id: 4,
        title: "Iclus — Web Portal",
        description: "Engineered the official Iclus web interface using Vue.js and Nuxt.js. Translated Figma designs into pixel-perfect responsive layouts, structured reusable components, and integrated dynamic backend content via REST API.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "REST API"],
        image: "/images/projects/iclus.png",
        liveDemoUrl: "https://iclus-frontend.suitdev.com/id",
        githubUrl: "",
        featured: false,
      },

      // 5. EMPLOYEE RECRUITMENT DASHBOARD (ATS)
      {
        id: 5,
        title: "Employee Recruitment Dashboard (ATS)",
        description: "Built an internal Applicant Tracking System (ATS) dashboard. Features include candidate application tracking, recruitment pipelines, dynamic status filtering, evaluation forms, and data visualization seamlessly integrated with backend REST APIs.",
        techStack: ["Vue.js", "Nuxt.js", "Tailwind CSS", "Pinia", "REST API", "Data Table"],
        image: "/images/projects/dashboard.png",
        liveDemoUrl: "https://dashboard-rekurtment.vercel.app/dashboard",
        githubUrl: "",
        featured: true,
      },

      // 6. SMART RECRUITMENT PLATFORM
      {
        id: 6,
        title: "Smart Recruitment Platform",
        description: "Comprehensive recruitment web platform built to streamline applicant screening and candidate tracking with responsive navigation and seamless API data flow.",
        techStack: ["Vue.js", "Tailwind CSS", "REST API", "State Management"],
        image: "/images/projects/smart.png",
        liveDemoUrl: "https://smart-recruitment-gilt.vercel.app/",
        githubUrl: "",
        featured: false,
      },

      // 7. UPNEXT
      {
        id: 7,
        title: "UpNext — Web App",
        description: "A modern web application crafted with a focus on fluid user experiences, clean responsive layouts, and performant frontend rendering.",
        techStack: ["Vue.js", "Tailwind CSS", "REST API", "Responsive Web"],
        image: "/images/projects/upnext.png",
        liveDemoUrl: "https://upnext-eta.vercel.app/",
        githubUrl: "",
        featured: false,
      },

      // 8. INTERACTIVE PORTFOLIO
      {
        id: 8,
        title: "Erika Zahrania — Interactive Portfolio",
        description: "Modern, dynamic personal portfolio featuring full bilingual support (ID & EN), scroll-reveal animations (AOS), image preview lightboxes, and a responsive component architecture built with Vue 3 and Tailwind CSS.",
        techStack: ["Vue.js 3", "Tailwind CSS", "TypeScript", "Vite", "AOS"],
        image: "/images/projects/portfolio.png",
        liveDemoUrl: "",
        githubUrl: "https://github.com/erikazahrania/erika-portfolio",
        featured: true,
      },
    ],

      // Certificates & Licenses
    certificates: [
      // 1. IT SPECIALIST - DATA ANALYTICS
      {
        id: 1,
        title: "IT Specialist — Data Analytics",
        issuer: "Certiport & Pearson VUE",
        issueDate: "December 2024",
        credentialUrl: "https://verify.certiport.com",
        image: "/images/certificates/cert-its-data-analytics.jpg",
      },

      // 2. IBM SKILLSBUILD
      {
        id: 2,
        title: "IBM Granite Models for Software Development (MDL-567)",
        issuer: "IBM SkillsBuild",
        issueDate: "October 2025",
        credentialUrl: "",
        image: "/images/certificates/cert-ibm-granite.png",
      },

      // 3. CERTIFICATE OF EMPLOYMENT - SUITMEDIA
      {
        id: 3,
        title: "Certificate of Employment — Frontend Developer Intern",
        issuer: "PT Suitmedia Kreasi Indonesia",
        issueDate: "December 2025",
        credentialUrl: "",
        image: "/images/certificates/cert-suitmedia-employment.jpg",
      },

      // 4. MAGANG BERDAMPAK KEMENDIKBUD
      {
        id: 4,
        title: "Certificate of Participation — Magang Berdampak",
        issuer: "Kemendikbudristek & Diktisaintek Berdampak",
        issueDate: "2025",
        credentialUrl: "",
        image: "/images/certificates/cert-magang-berdampak.jpg",
      },

      // 5. WADHWANI FOUNDATION
      {
        id: 5,
        title: "21st Century Employability Skills Program — Advanced",
        issuer: "Wadhwani Foundation",
        issueDate: "March 2024",
        credentialUrl: "https://opportunity.wfglobal.org",
        image: "/images/certificates/cert-wadhwani-skills.png",
      },

      // 6. ASISTEN PRAKTIKUM BASIS DATA
      {
        id: 6,
        title: "Teaching Assistant Certificate — Database Systems Practicum",
        issuer: "Faculty of Computer Science, UPN \"Veteran\" Jakarta",
        issueDate: "July 2025",
        credentialUrl: "",
        image: "/images/certificates/cert-asdos-basis-data.jpg",
      },
    ],
  },
};