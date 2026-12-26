import type { CvDocumentData } from "@/types/portfolio";

export const CV_FILE_URL = "/CV%20FAIZ.pdf";
export const CV_DOWNLOAD_FILENAME = "CV FAIZ.pdf";

export const CV_DOCUMENT: CvDocumentData = {
  fullName: "ACHMAD FAIZ YUDHA RAMADHAN",
  location: "Indonesia, Sumatera Selatan, Palembang",
  phone: "+6281226315243",
  email: "fynyourbaeid18@gmail.com",
  handle: "afaizyr",
  summary:
    "Mahasiswa Aktif semester 5 Program Studi Sistem Informasi di Universitas Multi Data Palembang, dengan fokus pada pengembangan Full Stack Web. Memiliki pengalaman dalam mengoordinasikan acara, memimpin tim, serta membangun aplikasi berbasis web. Aktif berpartisipasi berbagai kegiatan organisasi, sehingga terus mengembangkan kemampuan teknis, kepemimpinan, dan komunikasi.",
  workAndProjects: [
    {
      role: "Front-End Web Developer (Solo Project)",
      organization: "HIMSI UMDP - himsi.mdp.ac.id",
      period: "Jan 2026 - Feb 2026",
      bullets: [
        "Mengembangkan website profil organisasi yang responsif menggunakan React dan Next.js.",
        "Membangun beberapa halaman, termasuk profil organisasi, struktur kepengurusan, profil anggota, dokumentasi kegiatan, dan formulir aspirasi.",
        "Mengintegrasikan komponen yang dapat digunakan kembali untuk meningkatkan kemudahan pemeliharaan dan efisiensi pengembangan.",
        "Meningkatkan pengalaman pengguna melalui tata letak yang rapi, navigasi intuitif, dan penerapan praktik pengembangan front-end modern.",
      ],
    },
    {
      role: "Front-End Web Developer (Solo Project)",
      organization: "PT Cakra Prima Nusantara - cakraprimanusantara.vercel.app",
      period: "Okt 2026",
      bullets: [
        "Mengembangkan website company profile perusahaan produsen pupuk organik hayati secara mandiri menggunakan React dan Next.js, dari perancangan hingga deployment di Vercel.",
        "Menyajikan informasi perusahaan secara terstruktur, meliputi katalog produk, milestone perusahaan, daftar mitra, kerja sama riset, dan publikasi berita.",
        "Menerapkan optimasi SEO dan media sosial melalui metadata, Open Graph, dan Twitter Card, serta optimasi gambar menggunakan format WebP dan komponen gambar Next.js.",
        "Menghadirkan tampilan responsif dengan navigasi yang jelas, integrasi WhatsApp untuk komunikasi langsung, dan tautan lompat ke konten utama untuk aksesibilitas.",
      ],
    },
    {
      role: "Full-Stack Web Developer (Magang)",
      organization: "Toko Kacamata Raihan",
      period: "Sep 2026 - Des 2026",
      bullets: [
        "Mengembangkan aplikasi menggunakan React, Vite, TypeScript, dan Tailwind CSS pada sisi frontend, serta Node.js, Express.js, dan REST API pada sisi backend.",
        "Mengimplementasikan pengelolaan data produk, kategori, supplier, pembelian, serta pencatatan pergerakan stok menggunakan PostgreSQL dan Prisma ORM.",
      ],
    },
  ],
  organizations: [
    {
      role: "Member Front-End Developer",
      organization: "Google Developer Group on Campus UNSRI",
      period: "Jan 2026 - Okt 2026",
      bullets: [
        "Mempelajari dan menerapkan Git, GitHub, JavaScript, React, dan Tailwind CSS dalam pengembangan proyek kolaboratif bersama member.",
        'Mendapatkan Best Midterm Project "Aura", sebuah platform rekomendasi musik berbasis suasana hati (mood-based music recommendation) yang dilengkapi komponen antarmuka interaktif dan pengalaman pengguna yang dipersonalisasi.',
        "Menjabat sebagai Public Relations pada kegiatan Build With AI (BWAI), melakukan Media Partner ke berbagai Universitas dan Sekolah.",
        "Menjabat sebagai Project Officer dalam kegiatan internal Redesign Challenge 2026, dengan memimpin perencanaan, koordinasi, dan pelaksanaan program. Berkolaborasi dengan berbagai divisi, mengelola jadwal dan tahapan proyek, mengoordinasikan kebutuhan logistik acara, serta memastikan seluruh rangkaian kegiatan terlaksana dengan baik.",
        "Meraih penghargaan Best Member of Curriculum pada Q3.",
      ],
    },
    {
      role: "Sekretaris Kabinet",
      organization: "Senat Mahasiswa UMDP",
      period: "Jul 2026 - Sekarang",
      bullets: [
        "Mengelola administrasi persuratan organisasi, meliputi penyusunan dan penerbitan sekitar 50 surat keluar (undangan, surat tugas, surat keterangan, dan pemberitahuan), serta mengelola 7 surat masuk terkait kerja sama media partner.",
        "Menyusun dan mengembangkan Standar Operasional Prosedur (SOP) Administrasi sebagai pedoman alur persuratan dan koordinasi administrasi termasuk tata cara pembuatan dan pengajuan surat.",
        "Koordinator Mahasiswa PKKMB 2026, sebagai Ketua Pelaksana dengan mengelola perencanaan proyek, koordinasi antar divisi, komunikasi dengan pemangku kepentingan, pelaksanaan operasional, serta pengambilan keputusan strategis untuk memastikan keberhasilan penyelenggaraan kegiatan orientasi mahasiswa baru tahunan universitas.",
        "Bertugas sebagai Sekretaris I dalam kegiatan Latihan Keterampilan Manajemen Mahasiswa Tingkat 1 (LKMM I), dengan menangani kebutuhan administrasi, dokumentasi, dan pencatatan kegiatan.",
      ],
    },
    {
      role: "Ketua Bidang Litbang IT",
      organization: "HIMSI UMDP",
      period: "Jul 2026 - Sekarang",
      bullets: [
        "Membentuk dan merancang program kerja Bidang Litbang IT yang berfokus pada pengembangan teknologi, peningkatan kompetensi digital, serta penyebaran informasi bagi mahasiswa.",
        "Memimpin dan mengoordinasikan 4 anggota bidang melalui pembagian tugas dan tanggung jawab untuk memastikan setiap program kerja berjalan sesuai rencana.",
      ],
    },
  ],
  skills: [
    {
      category: "Frontend Development",
      items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      category: "Backend Development",
      items: ["Node.js", "Express.js", "REST API"],
    },
    {
      category: "Keterampilan Profesional",
      items: ["Manajemen Proyek", "Kepemimpinan", "Komunikasi", "Kolaborasi Tim", "Problem Solving"],
    },
  ],
  education: {
    degree: "Sarjana (S1) — Sistem Informasi",
    institution: "Universitas Multi Data Palembang",
    period: "Sep 2024 - Sekarang",
  },
  awards: [
    "Juara 3 Mini Hackathon - SIFEST 2025, diselenggarakan oleh SIFEST UIN Raden Fatah Palembang.",
    "Juara 2 Web Development - SCSI 2026, diselenggarakan oleh UIN Raden Fatah Palembang.",
  ],
};
