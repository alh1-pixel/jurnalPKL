# JurnalKu — Jurnal PKL

Website untuk membantu siswa mencatat kegiatan Praktik Kerja Lapangan (PKL), melihat status jurnal, dan membantu admin meninjau jurnal siswa.

## 1. Nama aplikasi dan alamat

- **Nama aplikasi:** JurnalKu — Jurnal PKL
- **Alamat Vercel:** https://jurnal-pkl-blond.vercel.app/

## 2. Menjalankan aplikasi di laptop

### Persyaratan

- Node.js dan npm
- Proyek Supabase yang sudah dikonfigurasi

### Instalasi dan konfigurasi

Jalankan perintah berikut dari folder proyek:

```bash
npm install
```

Variabel yang digunakan:

- `SUPABASE_URL`: URL proyek Supabase.
- `SUPABASE_SECRET_KEY`: secret key Supabase yang hanya dipakai di server.
- `SESSION_SECRET`: kunci untuk menandatangani sesi siswa dan admin.
- `ADMIN_PASSWORD`: kata sandi untuk login admin.

### Menjalankan server pengembangan

```bash
npm run dev
```

Buka http://localhost:3000 di browser.

### Pemeriksaan kode

```bash
npm run lint
npm run build
```

Jalankan pemeriksaan tersebut sebelum deployment dan catat hasil aktualnya.

## 3. Daftar halaman dan fungsinya

| Halaman             | Fungsi                                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| `/`                 | Beranda dan tautan ke halaman masuk siswa.                                                          |
| `/masuk`            | Login siswa dengan kode yang terdaftar.                                                             |
| `/jurnal`           | Melihat jurnal milik siswa yang sedang login, ringkasan durasi/status, dan tombol keluar.           |
| `/jurnal/baru`      | Membuat jurnal PKL baru.                                                                            |
| `/jurnal/[id]/ubah` | Mengubah jurnal milik siswa yang belum disetujui.                                                   |
| `/login`            | Login admin dengan kata sandi admin.                                                                |
| `/admin`            | Dashboard admin, rekap siswa, daftar jurnal, serta persetujuan atau permintaan revisi.              |
| `/admin/siswa`      | Menambah, mengubah, dan menghapus data siswa. Siswa yang sudah memiliki jurnal tidak dapat dihapus. |

## 4. Aturan bisnis dan lapisan penerapannya

### Validasi di server aplikasi

Aturan berikut diperiksa pada Server Actions sebelum data diproses:

- Tanggal jurnal harus hari ini atau maksimal 7 hari sebelumnya, menggunakan zona waktu Jakarta.
- Nama siswa harus berisi 3–40 karakter.
- Data kelas maksimal 50 karakter, tempat PKL maksimal 150 karakter, dan pembimbing maksimal 100 karakter.
- Kegiatan harus berisi 30–500 karakter.
- Kompetensi harus berisi 3–60 karakter.
- Durasi harus bilangan bulat 1–10 jam.
- Satu siswa hanya boleh mengirim satu jurnal per tanggal; aplikasi menangani error duplikasi dari database.
- Admin hanya dapat meninjau jurnal berstatus `diajukan`.
- Permintaan revisi harus memiliki catatan minimal 5 karakter.
- Siswa hanya dapat melihat dan mengubah jurnal yang terkait dengan ID dari sesi miliknya.
- Jurnal yang sudah disetujui tidak dapat diubah.
- Siswa yang memiliki jurnal tidak dapat dihapus.
- Halaman dan aksi admin memeriksa sesi admin di server.

Validasi HTML di browser membantu pengguna mengisi form, tetapi validasi server tetap menjadi pemeriksaan utama.

## 5. Keamanan, key, dan RLS

### Key dan kredensial yang digunakan

- `SUPABASE_URL`: alamat proyek Supabase.
- `SUPABASE_SECRET_KEY`: kredensial berhak tinggi untuk operasi database dari server.
- `SESSION_SECRET`: rahasia HMAC untuk validasi cookie sesi siswa dan admin.
- `ADMIN_PASSWORD`: kata sandi admin.

### Pemeriksaan akses aplikasi

- Cookie sesi ditandatangani menggunakan HMAC dan ditetapkan sebagai `httpOnly`, `sameSite: "lax"`, serta `secure` pada production.
- Server Actions admin memanggil pemeriksaan sesi admin.
- Operasi jurnal memakai ID siswa dari sesi server dan membatasi query berdasarkan kepemilikan jurnal.
- Route yang membutuhkan sesi mengarahkan pengguna yang belum login ke halaman masuk.

### Row Level Security (RLS)

Aplikasi menggunakan `SUPABASE_SECRET_KEY` dari server. Key berhak tinggi ini dapat melewati kebijakan RLS Supabase. Karena itu, RLS **tidak boleh dianggap sebagai lapisan yang membatasi query yang dilakukan klien server ini**. Otorisasi untuk request aplikasi dilakukan melalui pemeriksaan sesi dan kepemilikan di server.

## 6. Masalah yang ditemukan dan perbaikannya

- **Gejala:** penambahan atau perubahan data siswa menghasilkan `permission denied for table siswa`.
- **Penyebab:** role database yang digunakan aplikasi belum memiliki izin yang diperlukan untuk operasi pada tabel `siswa`.
- **Perbaikan:** berikan izin yang dibutuhkan kepada `service_role` di Supabase SQL Editor dan pastikan `SUPABASE_SECRET_KEY` yang digunakan aplikasi adalah key server yang sesuai. Contoh izin untuk operasi siswa:

  ```sql
  grant usage on schema public to service_role;
  grant select, insert, update, delete on table public.siswa to service_role;
  ```

  Sesuaikan grant dengan operasi yang memang dipakai dan aturan keamanan proyek. Jangan memberikan atau menggunakan key tersebut di sisi client.

## 7. Bagian yang belum selesai

-

## 8. Kode untuk masuk halaman jurnal murid
  1. PKL-A1N1
  2. PKL-A2N2
  3. PKL-A3N3
  4. DEMO001
  5. DEMO002
  6. DEMO003
  7. DEMO004
  8. DEMO005
