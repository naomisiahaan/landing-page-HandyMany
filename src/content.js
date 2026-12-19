/**
 * Semua teks yang tampil di halaman. Komponen hanya merender; ubah kata-kata di sini.
 */
export const CONTENT = {
  brand: "HandyMany",
  skipLink: "Lewati ke konten utama",
  navLabel: "Menu utama",
  navLinks: [
    { label: "Layanan", href: "#layanan" },
    { label: "Cara Kerja", href: "#cara-kerja" },
    { label: "Pilih Peran", href: "#peran" },
    { label: "FAQ", href: "#faq" },
  ],
  ctaDaftar: "Daftar Sekarang",
  hero: {
    badge: "Early Access",
    title: "Jadilah Bagian dari Perjalanan HandyMany!",
    lead: "Pilih teknisi, atur jadwal kunjungan, dan bayar langsung ke teknisi setelah pekerjaan selesai.",
    techLink: "Saya teknisi, ingin bergabung",
    imageAlt: "Tampilan aplikasi HandyMany",
    imageFallback: "Tangkapan layar aplikasi",
  },
  services: {
    eyebrow: "Kenapa HandyMany",
    title: "Mengapa Bergabung dengan HandyMany?",
    description:
      "Kami membangun ekosistem layanan rumah tangga yang memudahkan pengguna dan memberi ruang tumbuh bagi penyedia jasa di Batam.",
    items: [
      {
        title: "Platform layanan rumah tangga lokal",
        description:
          "Dibangun untuk kebutuhan warga Batam dengan layanan yang relevan dan dekat.",
      },
      {
        title: "Profil penyedia jasa",
        description:
          "Tampilkan keahlian dan informasi layanan agar mudah ditemukan pelanggan.",
      },
      {
        title: "Portofolio pekerjaan",
        description:
          "Bantu calon pelanggan melihat kualitas kerja sebelum memilih.",
      },
      {
        title: "Rating dan ulasan",
        description:
          "Bangun kepercayaan lewat pengalaman nyata dari pengguna.",
      },
      {
        title: "Pemesanan praktis",
        description:
          "Alur yang sederhana dari mencari layanan sampai menghubungi penyedia jasa.",
      },
    ],
  },
  howItWorks: {
    eyebrow: "Cara kerja",
    title: "Mudah untuk pelanggan, jelas untuk teknisi",
    subtitle:
      "Lihat alur pemesanan bagi pengguna dan alur kerja bagi teknisi dalam satu tempat.",
    customerLabel: "Untuk pelanggan",
    steps: [
      {
        title: "Pilih teknisi",
        description: "Cari teknisi sesuai kebutuhan dan lihat profilnya.",
      },
      {
        title: "Atur kunjungan",
        description: "Pilih tanggal, jam kedatangan, dan alamat rumahmu.",
      },
      {
        title: "Bayar setelah selesai",
        description: "Pembayaran langsung ke teknisi, di luar aplikasi.",
      },
    ],
  },
  screenshots: {
    title: "Lihat aplikasinya",
    subtitle: "Beberapa tampilan dari versi uji coba.",
    listLabel: "Tampilan aplikasi HandyMany",
  },
  audience: {
    hiddenTitle: "Untuk siapa HandyMany",
    customers: {
      tag: "Pengguna",
      title: "Temukan layanan rumah tangga dengan lebih mudah.",
      benefits: [
        "Lihat profil teknisi sebelum memesan",
        "Pilih tanggal, jam kedatangan, dan alamat",
        "Bayar langsung ke teknisi, di luar aplikasi",
      ],
      cta: "Daftar Sekarang",
    },
    technicians: {
      tag: "Teknisi",
      title: "Kembangkan peluang usahamu bersama HandyMany.",
      benefits: [
        "Daftar dan pilih keahlianmu",
        "Akunmu diverifikasi sebelum aktif",
        "Terima pesanan dari pelanggan di sekitarmu",
      ],
      cta: "Gabung sebagai Teknisi",
    },
  },
  technicianFlow: {
    label: "Untuk teknisi",
    title: "Alur kerja untuk teknisi",
    subtitle: "Dari mendaftar sampai menerima pembayaran, begini prosesnya.",
    cta: "Gabung sebagai Teknisi",
    groups: [
      {
        id: "mendaftar",
        label: "Mendaftar",
        start: 1,
        steps: [
          {
            title: "Daftar sebagai teknisi",
            description: "Isi data dirimu lewat aplikasi.",
          },
          {
            title: "Pilih keahlian",
            description: "Tentukan jenis layanan yang kamu kerjakan.",
          },
          {
            title: "Verifikasi akun",
            description: "Kirim data verifikasi agar akunmu bisa ditinjau.",
          },
        ],
      },
      {
        id: "pesanan",
        label: "Saat ada pesanan",
        start: 4,
        steps: [
          {
            title: "Terima pesanan",
            description: "Pelanggan memesan, kamu mengonfirmasi jadwal kunjungan.",
          },
          {
            title: "Datang dan kerjakan",
            description: "Menuju lokasi sesuai jadwal, lalu kerjakan pekerjaannya.",
          },
          {
            title: "Selesai dan terima bayaran",
            description:
              "Setelah pekerjaan disetujui, pembayaran langsung dari pelanggan, di luar aplikasi.",
          },
        ],
      },
    ],
  },
  faq: {
    title: "Pertanyaan umum",
    badge: "FAQ",
    subtitle: "Jawaban singkat seputar versi uji coba HandyMany.",
    help: {
      title: "Masih ada pertanyaan?",
      contactText: "Tanyakan langsung kepada kami.",
      fallbackText:
        "Daftar sekarang, kami hubungi kamu saat versi uji coba siap dipakai.",
      whatsappCta: "Hubungi lewat WhatsApp",
      emailCta: "Kirim email",
      fallbackCta: "Daftar Sekarang",
    },
    items: [
      {
        id: "siap-dipakai",
        question: "Apakah HandyMany sudah bisa dipakai?",
        answer:
          "Saat ini masih versi uji coba untuk Android. Daftar sekarang dan kami hubungi kamu saat siap dipakai.",
      },
      {
        id: "pembayaran",
        question: "Bagaimana cara membayar?",
        answer:
          "Pembayaran langsung ke teknisi, di luar aplikasi. Aplikasi hanya dipakai untuk memilih teknisi dan mengatur jadwal kunjungan.",
      },
      {
        id: "wilayah",
        question: "Di mana layanan tersedia?",
        answer: "Saat ini untuk wilayah Batam.",
      },
      {
        id: "biaya",
        question: "Berapa biayanya?",
        answer:
          "Estimasi biaya ditampilkan saat kamu mengatur kunjungan. Biaya akhir disepakati langsung dengan teknisi.",
      },
      {
        id: "pemasangan",
        question: "Bagaimana cara memasang versi uji coba?",
        answer:
          "Setelah mendaftar, kamu akan mendapat tautan unduh. Buka file yang diunduh, izinkan instal dari sumber ini bila diminta, lalu buka HandyMany.",
      },
    ],
    data: {
      id: "data",
      question: "Bagaimana data saya dipakai?",
      answerBefore:
        "Data hanya dipakai untuk menghubungi kamu terkait uji coba aplikasi. Selengkapnya di ",
      linkLabel: "Kebijakan Privasi",
      linkHref: "kebijakan-privasi.html",
      answerAfter: ".",
    },
    afterData: [
      {
        id: "gabung-teknisi",
        question: "Bagaimana cara bergabung sebagai teknisi?",
        answer:
          "Daftar lewat tombol Gabung sebagai Teknisi, pilih keahlianmu, lalu lengkapi verifikasi akun.",
      },
    ],
  },
  closing: {
    title: "Siap mencoba HandyMany?",
    text: "Daftar sekarang, kami hubungi kamu saat versi uji coba siap dipakai.",
    cta: "Daftar Sekarang",
  },
  footer: {
    tagline: "Home Service Marketplace Â· Batam",
    copyright: "Â© 2026 HandyMany. Semua hak dilindungi.",
  },
  privacy: {
    title: "Kebijakan Privasi",
    updated: null,
    updatedLabel: "Terakhir diperbarui",
    updatedFallback: "[ISI PEMILIK]",
    ownerNotice: "Perlu diisi pemilik sebelum halaman diterbitkan",
    neutralFallback: "Informasi ini akan segera tersedia.",
    sections: [
      {
        id: "pendahuluan",
        title: "Pendahuluan",
        text: "Halaman ini menjelaskan bagaimana HandyMany memakai data yang kamu isi saat mendaftar uji coba.",
      },
      {
        id: "data",
        title: "Data yang kami kumpulkan",
        text: "Nama, kontak (WhatsApp atau email), peran (pelanggan atau teknisi), kecamatan, dan sumber kunjungan ke halaman ini.",
      },
      {
        id: "tujuan",
        title: "Tujuan penggunaan",
        text: "Menghubungi kamu terkait uji coba aplikasi HandyMany.",
      },
      {
        id: "penyimpanan",
        title: "Penyimpanan dan pengolah data",
        owner: true,
        value: null,
        placeholder:
          "[ISI PEMILIK: nama pengelola dan layanan penyimpanan formulir (mis. Google Forms), serta lokasi data]",
      },
      {
        id: "retensi",
        title: "Berapa lama data disimpan",
        owner: true,
        value: null,
        placeholder: "[ISI PEMILIK]",
      },
      {
        id: "hak",
        title: "Hak kamu (akses, koreksi, penghapusan) dan cara menghubungi",
        owner: true,
        value: null,
        placeholder: "[ISI PEMILIK: kontak]",
      },
      {
        id: "perubahan",
        title: "Perubahan kebijakan",
        text: "Kebijakan ini dapat diperbarui. Tanggal pembaruan terakhir tercantum di bawah.",
      },
    ],
  },
  thankYou: {
    title: "Terima kasih sudah mendaftar",
    lead: "Unduh versi uji coba di bawah ini.",
    download: "Unduh Aplikasi (Android)",
    steps: [
      "Buka file yang diunduh",
      "Izinkan instal dari sumber ini bila diminta",
      "Buka HandyMany",
    ],
    back: "Kembali ke beranda",
    newTab: "(membuka di tab baru)",
  },
};

/**
 * Daftar gambar mockup. Berkas dicari di public/assets/screens/<id>.(webp|png|svg);
 * bila tidak ada, hero memakai fallback lama dan galeri memakai placeholder.
 */
export const SCREENSHOTS = {
  hero: {
    id: "hero",
    fallback: "assets/app-screenshot.svg",
    alt: "Tampilan aplikasi HandyMany",
    placeholder: "Tangkapan layar aplikasi",
    width: 540,
    height: 1170,
    fallbackWidth: 323,
    fallbackHeight: 506,
  },
  gallery: [
    {
      id: "cari",
      label: "Cari teknisi",
      alt: "Layar Cari teknisi di aplikasi HandyMany",
      placeholder: "Tangkapan layar",
      width: 390,
      height: 844,
    },
    {
      id: "profil",
      label: "Lihat profil",
      alt: "Layar Lihat profil di aplikasi HandyMany",
      placeholder: "Tangkapan layar",
      width: 720,
      height: 1491,
    },
    {
      id: "kunjungan",
      label: "Atur kunjungan",
      alt: "Layar Atur kunjungan di aplikasi HandyMany",
      placeholder: "Tangkapan layar",
      width: 390,
      height: 844,
    },
  ],
};

