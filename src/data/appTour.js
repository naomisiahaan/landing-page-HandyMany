import imgCari from "../assets/Cari Teknisi.png";
import imgProfil from "../assets/Profil Teknisi.png";
import imgAtur from "../assets/Atur Kunjungan.png";
import imgPantau from "../assets/Pantau Pesanan.png";
import imgDaftar from "../assets/Daftar sebagai penyedia.png";
import imgKeahlian from "../assets/Pilih Keahlian.png";
import imgVerifikasi from "../assets/Verifikasi akun.png";
import imgTerima from "../assets/Terima pesanan.png";

export const ROLES = [
  {
    id: "pengguna",
    label: "Pengguna",
    intro: "Cari teknisi, atur kunjungan, dan pantau pesananmu dari satu aplikasi.",
    cta: {
      label: "Daftar Sekarang",
      kind: "customer",
      eventName: "klik_daftar",
      lokasi: "tur_pengguna",
    },
    features: [
      { id: "cari-teknisi", judul: "Cari teknisi", deskripsi: "Cari berdasarkan nama atau layanan, lalu saring hasilnya.", layar: "02-cari-teknisi", gambar: imgCari, status: "tersedia" },
      { id: "profil-teknisi", judul: "Profil teknisi", deskripsi: "Lihat ulasan dan hasil kerja sebelum memutuskan.", layar: "03-profil-teknisi", gambar: imgProfil, status: "tersedia" },
      { id: "atur-kunjungan", judul: "Atur kunjungan", deskripsi: "Pilih layanan, tanggal, jam kedatangan, dan alamat. Estimasi biaya langsung terlihat.", layar: "04-atur-kunjungan", gambar: imgAtur, status: "tersedia" },
      { id: "pantau-pesanan", judul: "Pantau pesanan", deskripsi: "Ikuti status pesananmu: dikonfirmasi, teknisi menuju lokasi, dikerjakan, selesai.", layar: "07-lacak-pesanan", gambar: imgPantau, status: "tersedia" },
    ],
  },
  {
    id: "teknisi",
    label: "Teknisi",
    intro: "Kenali cara bergabung sebagai teknisi di HandyMany.",
    cta: {
      label: "Gabung sebagai Teknisi",
      kind: "technician",
      eventName: "klik_teknisi",
      lokasi: "tur_teknisi",
    },
    features: [
      { id: "data-diri", judul: "Daftar sebagai penyedia", deskripsi: "Isi data dirimu untuk mulai bergabung.", layar: "01-data-diri", gambar: imgDaftar, status: "tersedia" },
      { id: "keahlian", judul: "Pilih keahlian", deskripsi: "Tentukan layanan yang kamu kerjakan.", layar: "02-keahlian", gambar: imgKeahlian, status: "tersedia" },
      { id: "verifikasi", judul: "Verifikasi akun", deskripsi: "Lengkapi data verifikasi agar akunmu bisa ditinjau.", layar: "03-verifikasi", gambar: imgVerifikasi, status: "tersedia" },
      { id: "terima-pesanan", judul: "Terima pesanan", deskripsi: "Terima dan konfirmasi pesanan dari pelanggan.", layar: "05-terima-pesanan", gambar: imgTerima, status: "tersedia" },
    ],
  },
];

export const ORDER_STAGES = [
  {
    id: "dikonfirmasi",
    label: "Dikonfirmasi",
    customer: "Menerima konfirmasi pesanan",
    technician: "Menerima dan mengonfirmasi pesanan",
  },
  {
    id: "menuju-lokasi",
    label: "Teknisi menuju lokasi",
    customer: "Memantau status kunjungan",
    technician: "Berangkat menuju lokasi",
  },
  {
    id: "dikerjakan",
    label: "Dikerjakan",
    customer: "Menyiapkan akses ke lokasi",
    technician: "Mengerjakan pekerjaan",
  },
  {
    id: "selesai",
    label: "Selesai",
    customer: "Menyetujui pekerjaan dan membayar langsung ke teknisi",
    technician: "Menyelesaikan pekerjaan dan menerima pembayaran langsung",
  },
];
