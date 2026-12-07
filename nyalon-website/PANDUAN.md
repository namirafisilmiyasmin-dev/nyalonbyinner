# Panduan Website Nyalon by Inner

Website ini bisa diedit lewat formulir (Pages CMS), tanpa menyentuh kode.
Tampilan website sama persis dengan versi sebelumnya.

## Isi paket

| Bagian | Fungsi |
|---|---|
| `public/` | Seluruh website (inilah yang tayang) |
| `public/content/` | Semua teks, harga, ulasan, artikel (yang diedit lewat formulir) |
| `public/images/` | Semua foto |
| `.pages.yml` | Daftar formulir editor (jangan diubah) |
| `netlify.toml` | Pengaturan hosting Netlify (jangan diubah) |
| `pages-yml-salinan.txt` | Salinan `.pages.yml` yang terlihat, untuk cadangan |

## Pasang sekali saja (sekitar 20 menit)

### 1. GitHub
1. Daftar di github.com, lalu klik **New repository**.
2. Nama: `nyalon-website`, pilih **Private**, klik **Create repository**.
3. Ekstrak ZIP ini di komputer. Di halaman repository klik **uploading an existing file**.
4. Seret **semua isi** folder hasil ekstrak (folder `public`, file `.pages.yml`, `netlify.toml`, dan lainnya) ke halaman itu.
5. Tunggu sampai semua terunggah, lalu klik tombol hijau **Commit changes**.
6. Periksa daftar file di repository: pastikan `.pages.yml` ada. File berawalan titik sering tersembunyi di Mac, jadi kalau belum ada: klik **Add file, lalu Create new file**, ketik nama `.pages.yml`, tempel isi `pages-yml-salinan.txt`, lalu **Commit**.

### 2. Netlify
1. Daftar di netlify.com dengan **Sign up with GitHub**.
2. Klik **Add new project, lalu Import an existing project, lalu GitHub**, dan pilih repository `nyalon-website`.
3. Biarkan *Build command* kosong. *Publish directory* sudah diatur otomatis menjadi `public` oleh `netlify.toml`.
4. Klik **Deploy**. Beberapa menit kemudian website tayang di alamat `xxxx.netlify.app`.
5. Ganti alamatnya di **Project configuration, lalu Change project name**.

### 3. Pages CMS (editor)
1. Buka **app.pagescms.org**, login dengan GitHub, dan izinkan akses ke repository `nyalon-website`.
2. Pilih repository. Menu editor akan muncul di sisi kiri.

## Edit sehari-hari

Setelah klik **Save** di Pages CMS, website ter-update otomatis dalam 1 sampai 2 menit.

| Mau mengubah | Buka menu |
|---|---|
| Harga, nama, atau deskripsi layanan | Layanan: Hair / Nail / Lash / Relaxation |
| Menambah layanan baru | Layanan (kategori terkait), lalu kelompok, lalu **Add an entry** |
| Layanan di "Paling Banyak Dipilih" | Layanan, isi kolom *Urutan* (1, 2, 3...). Kosongkan untuk menyembunyikan |
| Promo di bar paling atas | Teks Situs, lalu Bar promo |
| Judul dan kalimat beranda | Teks Situs, lalu Bagian utama beranda |
| Nomor WhatsApp, alamat, jam, Instagram, TikTok | Pengaturan Umum |
| Foto utama beranda dan foto lokasi | Pengaturan Umum |
| Foto kategori dan banner layanan | Layanan (kategori terkait) |
| Ulasan pelanggan | Ulasan Pelanggan |
| Pertanyaan umum (FAQ) | Teks Situs, lalu Pertanyaan umum |
| Artikel blog | Blog / Artikel |
| Versi bahasa Inggris | Teks Situs (English) |

Tips:
- Tulis harga seperti `125K` atau `450K - 800K`. Otomatis tampil `Rp125rb` atau `Rp450rb - Rp800rb`.
- Teks bahasa Indonesia dan Inggris diisi di dua menu terpisah.
- Nama layanan dan harga hanya satu bahasa (dipakai untuk keduanya).
- Foto: gunakan `.webp` atau `.jpg`, lebar maksimal sekitar 1600 px, dan di bawah 300 KB agar website tetap cepat.
- Rating Google di beranda tersembunyi sampai Anda mengisi skor **dan** jumlah ulasan di Pengaturan Umum.

## Yang belum bisa diubah lewat formulir

Warna, font, tata letak, dan menambah kategori utama baru (di luar Hair, Nail, Lash, Relaxation) masih perlu bantuan edit kode.
Kata-kata kecil seperti "Baca selengkapnya", "Baca juga", dan "MENU" masih tetap.

## Domain sendiri (opsional)

Alamat `.netlify.app` gratis selamanya. Jika nanti ingin `namaanda.com`, beli domain di penyedia mana saja,
lalu sambungkan di **Netlify, Domain management, Add a domain**. Isi website dan editor tidak perlu diubah.

## Jika ada masalah

- **Halaman tampil kosong atau "Konten gagal dimuat":** jangan buka `index.html` dengan klik dua kali di komputer. Lihat hasilnya lewat alamat Netlify.
- **Perubahan belum tampil:** tunggu 2 menit lalu muat ulang (Ctrl+F5). Cek tab **Deploys** di Netlify, harus berstatus *Published*.
- **Pages CMS menampilkan error di konfigurasi:** buka **Configuration** di Pages CMS dan baca baris yang disorot. Jika bermasalah pada bagian `list:`, ganti blok `list:` tersebut menjadi `list: true`, lalu simpan. Atau kirim pesan errornya ke Claude.
- **Salah edit:** setiap perubahan tersimpan di riwayat GitHub (tab **Commits**), sehingga versi lama bisa dikembalikan.
