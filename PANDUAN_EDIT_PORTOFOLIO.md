# Panduan Edit Portofolio Malika

## Apa yang diperbaiki

Portofolio sudah disesuaikan dengan CV Bahasa Indonesia, CV Bahasa Inggris, dan pengalaman yang diberikan. Perubahan utama mencakup lokasi menjadi **Ciamis, Jawa Barat**, IPK **3,75/4,00**, pendidikan di **Universitas Siliwangi (2022–2026)**, kerja praktik di **BPS Kota Tasikmalaya**, KKN di **Sukamukti**, pengalaman OSIS, proyek **LaporinAja**, **Santapp**, dan **Seungbufest**, serta workshop yang disebutkan.

Portfolio sekarang menggunakan **English sebagai bahasa default** dan memiliki tombol **ID / EN** di header. Tombol tersebut mengganti konten utama, navigasi, deskripsi pengalaman, proyek, pendidikan, workshop, dan label kontak.

## Penyebab halaman merah atau error

Dari pemeriksaan proyek, kode React dan TypeScript sebenarnya dapat dikompilasi. Masalah utama yang ditemukan adalah tombol CV lama menggunakan alamat `/manus-storage/malika-profile-cv_b8f7a275.pdf`. Pada server lokal alamat tersebut mengembalikan status **500** karena storage proxy proyek tidak aktif dan file tersebut tidak tersedia pada proyek yang diekstrak. Tautan tersebut sudah diganti dengan satu tautan PDF CV terbaru yang valid.

Jika yang terlihat adalah kotak merah atau kotak hijau mengelilingi elemen saat membuka preview, itu bukan bagian dari desain website. Kotak tersebut adalah penanda elemen interaktif dari mode preview/debug. Pada build akhir, console browser tidak menampilkan error JavaScript.

## Lokasi file penting

| Kebutuhan | File |
| --- | --- |
| Semua teks portofolio ID dan EN | `client/src/pages/Home.tsx` |
| Foto profil, logo, dan link CV | `client/src/pages/Home.tsx`, bagian `ASSETS` |
| Warna, layout, responsif, dan animasi | `client/src/index.css` |
| Judul dan deskripsi mesin pencari | `client/index.html` |
| Catatan proyek dan cara menjalankan | `README.md` |

## Cara mengganti isi

Buka `client/src/pages/Home.tsx`. Di bagian atas terdapat dua objek besar, yaitu `content.id` dan `content.en`. Ubah nilai di kedua objek tersebut secara berpasangan agar versi Bahasa Indonesia dan Inggris tetap konsisten.

Untuk mengganti nama, ringkasan, lokasi, judul section, isi pengalaman, proyek, pendidikan, workshop, dan teks kontak, edit nilai pada `content.id` dan `content.en`. Untuk menambah proyek, tambahkan objek baru ke array `projects` pada kedua bahasa. Setiap proyek memakai `number`, `title`, `type`, `copy`, `tags`, `icon`, `screenshot`, dan `source`. Nilai `icon` fallback yang tersedia saat ini adalah `queue`, `food`, dan `search`. Screenshot asli tiga proyek dan link source code sudah terpasang pada versi terbaru.

Kontak yang terpasang saat ini adalah email `malikafanyzara34@gmail.com`, WhatsApp `085877088810` melalui link `https://wa.me/6285877088810`, dan Instagram `@maleycca` melalui link `https://www.instagram.com/maleycca`. Link LinkedIn dari versi proyek sebelumnya masih dipertahankan sementara di section kontak: `https://www.linkedin.com/in/malika-fanyzar-azzahra-49873b292`. Pastikan URL tersebut memang akun LinkedIn Anda; jika bukan, ganti atau hapus URL itu di `Home.tsx`.

Untuk mengganti foto profil, link CV, screenshot proyek, source code, atau sertifikat, edit objek `ASSETS` berikut:

```ts
const ASSETS = {
  portrait: "URL_FOTO_PROFIL",
  mark: "URL_LOGO",
  cvPdf: "URL_PDF_CV_TERBARU",
  certificate: "URL_SERTIFIKAT_GEMINI",
  laporinScreenshot: "URL_SCREENSHOT_LAPORINAJA",
  santappScreenshot: "URL_SCREENSHOT_SANTAPP",
  seungbufestScreenshot: "URL_SCREENSHOT_SEUNGBUFEST",
  laporinSource: "URL_SOURCE_LAPORINAJA",
  santappSource: "URL_SOURCE_SANTAPP",
  seungbufestSource: "URL_SOURCE_SEUNGBUFEST",
};
```

Untuk mengganti email, WhatsApp, Instagram, atau LinkedIn, cari masing-masing URL di `Home.tsx`, lalu ganti seluruh kemunculannya bila diperlukan. Format nomor WhatsApp untuk link harus menggunakan kode negara tanpa angka 0 pertama, yaitu `6285877088810`.

## Cara menjalankan di komputer

Pastikan Node.js versi 20 atau lebih baru dan pnpm sudah terpasang. Jalankan perintah berikut dari folder proyek:

```bash
pnpm install
pnpm dev
```

Kemudian buka alamat yang ditampilkan, biasanya `http://localhost:3000`.

Sebelum dipublikasikan, jalankan pemeriksaan berikut:

```bash
pnpm check
pnpm build
```

Keduanya harus selesai tanpa error. Warning konfigurasi dari dependensi pnpm tidak menghentikan proses build, tetapi dapat diperbarui pada pemeliharaan berikutnya.

## Catatan konten sertifikat

`Gemini Unity Festival · 2026` ditampilkan sebagai workshop/pengembangan karena file sertifikatnya belum terdapat di antara lampiran yang diterima. Setelah sertifikat tersedia dan judul atau status penghargaan sudah dapat diverifikasi, tambahkan link atau keterangan yang tepat di array `workshops` pada kedua bahasa.

## Catatan deployment

File foto, logo, dan CV pada versi ini menggunakan URL CDN yang valid. Jika ingin mengganti aset, gunakan URL publik baru dan pastikan URL tersebut dapat dibuka tanpa login. Jangan menggunakan path lokal seperti `/home/ubuntu/...` karena path tersebut tidak tersedia setelah website dipublikasikan.
