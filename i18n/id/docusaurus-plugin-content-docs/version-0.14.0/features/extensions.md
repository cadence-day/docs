import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Ekstensi {#extensions}

[Buka Ekstensi di Cadence](https://app.cadence.day/settings/extensions) ([cara kerja tautan ini](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="Cara kerjanya: membuka Ekstensi di Pengaturan, menyalakan Kalender, dan melihat acaranya pada satu jam">
  Nyalakan ekstensi di Pengaturan, lalu ketuk satu jam untuk melihat apa yang ditambahkannya.
</HowItWorksClip>

Ekstensi menambahkan konteks pada jam-jam yang Anda catat: kalender Anda, di mana Anda berada, apa yang dilakukan tubuh Anda, atau apa yang Anda kerjakan di layanan lain. Ekstensi berjalan di iPhone Anda, masing-masing bersifat opsional, dan tidak ada yang berfungsi sampai Anda menyalakan atau menghubungkannya. **Ekstensi memerlukan akun**: tanpa akun, tidak ada ekstensi. Mulai versi 0.14.0, ekstensi adalah bagian dari [Cadence Pro](../faq/cadence-pro.md); akun yang sudah ada tetap memakainya gratis. Di paket gratis, setiap kartu bertuliskan **Pro**.

## Galeri {#the-gallery}

Buka **Pengaturan → Ekstensi**. Setiap ekstensi punya kartunya sendiri dengan statusnya, dan Anda bisa mencari di daftar.

| Ekstensi | Apa yang ditambahkannya pada satu jam |
| --- | --- |
| [Kalender](#calendar) | Acara kalender Anda |
| [Apple Health](#apple-health) | Bacaan Apple Health Anda |
| [Lokasi](#location) | Di mana Anda berada, di peta |
| [Strava](#strava) | Aktivitas Anda |
| [Linear](#linear) | Isu Anda |
| [GitHub](#github) | Commit dan pull request Anda |
| [Spotify](#spotify) | Musik yang Anda putar |

Sebuah kartu bisa bertuliskan:

- **Aktif** atau **Mati**: ekstensi yang memakai iPhone Anda. Anda menyalakannya dengan sakelar.
- **Hubungkan**: ekstensi yang memerlukan akun Anda di layanan lain.
- **Perlu izin**: akses iOS belum ada.

Segel menandai ekstensi yang **Disertifikasi Cadence**. Sebelum versi 0.14.0, label **Pratinjau** menandai ekstensi yang termasuk Cadence Pro dan masih gratis; itu adalah Linear.

## Satu halaman per ekstensi {#one-page-per-extension}

Ketuk kartu untuk membuka halamannya. Halaman itu punya sakelar atau tombol **Hubungkan**, **Yang dibacanya**, **Privasi**, **Yang dikumpulkannya** dan, jika ekstensi menyimpan data yang bisa Anda ekspor atau hapus, **Data**. Ekstensi dengan tampilan rincian juga menawarkan **Pratinjau**, yang membuka tampilan itu dengan data contoh, sehingga Anda bisa melihat sebelum menyalakan apa pun.

Apa yang ditambahkan sebuah ekstensi muncul saat Anda mengetuk satu jam. Gunakan **Edit widget** di sana untuk memilih apa yang tampil dan urutannya ([rincian satu jam](./activity-tracking.md#details-of-an-hour)).

## Kalender {#calendar}

Nyalakan, lalu iOS meminta akses ke kalender Anda. Cadence kemudian menampilkan acara pada jam yang Anda buka, dan agenda hari itu.

- **Membaca:** judul, waktu, dan warna kalender setiap acara. Cadence tidak menambah atau mengubah acara.
- **Disimpan:** tidak di mana pun. Acara dibaca langsung dari iPhone Anda dan hanya ditahan di memori.

## Apple Health {#apple-health}

Nyalakan, lalu iOS menanyakan apa yang boleh dibaca Cadence. Satu jam kemudian menampilkan bacaan Anda, dan mengetuk salah satunya membuka 7 hari terakhir.

- **Membaca:** detak jantung, detak jantung istirahat, variabilitas detak jantung, langkah, jarak berjalan dan berlari, jarak bersepeda, lantai yang didaki, menit olahraga, jam berdiri, energi aktif, tidur, latihan, dan menit mindful. Cadence **tidak pernah menulis** ke Apple Health.
- **Disimpan:** sebagai total per jam hanya di iPhone Anda, di luar iCloud dan cadangan perangkat, sampai Anda menghapusnya. Cadence juga menyalin riwayat Anda yang sudah ada, mundur hingga bacaan paling awal Anda.
- **Pilih apa yang tampil:** sakelar **Metrik** menyembunyikan sebuah bacaan. Sakelar itu tidak menghentikan Cadence membacanya; untuk itu, ubah akses di aplikasi Apple Health.

## Lokasi {#location}

Nyalakan, lalu iOS meminta akses **Saat Aplikasi Digunakan**. Cadence tidak pernah meminta **Selalu** dan tidak merekam di latar belakang. Saat Anda mencatat satu jam, Cadence membaca posisi Anda satu kali dan menyimpannya sebagai tempat untuk jam itu. Ketuk peta pada satu jam untuk melihat perjalanan hari itu dan peta layar penuh.

- **Membaca:** posisi perkiraan Anda, pada saat Anda mencatat satu jam.
- **Disimpan:** hanya di iPhone Anda, di luar iCloud dan cadangan perangkat, sampai Anda menghapusnya.
- **Tampilkan peta pada slot** menyembunyikan atau menampilkan peta pada satu jam.

Jam yang dicatat saat Lokasi mati tidak punya tempat.

## Ekstensi yang terhubung ke layanan {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub, dan Spotify memerlukan akun Anda di sana. Buka ekstensinya dan ketuk **Hubungkan**.

- Proses masuk Anda disimpan di Keychain iPhone Anda, tidak pernah di server Cadence. Untuk Linear dan GitHub, proses masuk melewati server Cadence, yang tidak menyimpan apa pun. Strava dan Spotify masuk langsung dari iPhone Anda.
- Saat Anda membuka satu jam, iPhone Anda bertanya langsung ke layanan itu. Apa yang kembali ditampilkan kepada Anda dan **tidak disimpan**.
- Ekstensi ini hanya membaca: tidak bisa mengubah apa pun di akun Anda di sana.

### Strava {#strava}

Anda terhubung dengan aplikasi Strava Anda sendiri, yang memerlukan langganan Strava. Halaman ekstensi mencantumkan langkah-langkahnya; Client ID dan Client Secret Anda tetap di iPhone Anda dan hanya dikirim ke Strava.

**Membaca:** nama, jenis olahraga, waktu mulai, waktu bergerak, dan jarak aktivitas Anda. Satu jam menampilkan aktivitas yang Anda mulai di dalamnya, dan tampilan rincian menampilkan tujuh hari hingga jam itu.

### Linear {#linear}

**Membaca:** isu yang ditugaskan kepada Anda yang Anda mulai atau selesaikan: pengenal, judul, tautan, serta waktu dimulai dan selesainya.

### GitHub {#github}

Setelah masuk, pilih repositori mana yang bisa dilihat Cadence. Sebuah organisasi mungkin perlu menyetujuinya lebih dulu.

**Membaca:** commit Anda (id, judul, waktu) dan pull request yang Anda buka, gabungkan, atau tinjau (nomor, judul, tautan, waktu), beserta repositori dan organisasinya. Cadence tidak pernah meminta kode, meskipun izin **Contents** dari GitHub memungkinkan untuk membacanya. **Sembunyikan nama privat** menyembunyikan nama pekerjaan yang privat.

### Spotify {#spotify}

Anda terhubung dengan Client ID dari aplikasi Spotify Anda sendiri, yang memerlukan Spotify Premium. Halaman ekstensi mencantumkan langkah-langkahnya.

**Membaca:** lagu yang baru Anda putar: judul, artis, tautan, durasi, dan waktu. Spotify hanya membagikan lagu terbaru Anda, jadi jam yang lebih lama mungkin tidak menampilkan apa pun atau hanya sebagian.

## Mematikan, menghapus, dan memindahkan {#turning-off-deleting-and-moving}

- **Mematikan Kalender, Apple Health, atau Lokasi** menghentikannya dan menyimpan riwayat apa pun.
- **Hapus riwayat lokasi** dan **Hapus riwayat kesehatan**, di halaman ekstensi itu, menghapusnya. Selama Apple Health menyala, Cadence membaca riwayat Kesehatan Anda lagi saat berikutnya dibuka; matikan dulu jika Anda ingin riwayatnya hilang.
- **Putuskan** mengeluarkan sebuah layanan di iPhone ini. **Putuskan dan hapus data** juga menghapus detail aplikasi Strava atau Spotify milik Anda sendiri.
- Keluar dari Cadence menghapus proses masuk dan detail aplikasi ini dari iPhone Anda.
- **Ekspor semua data ekstensi** menyimpan **riwayat lokasi dan Kesehatan** Anda ke sebuah file yang dilindungi frasa sandi pilihan Anda, dan **Impor data ekstensi** mengembalikannya di iPhone lain. Proses masuk tidak ada di dalam file. Cadence tidak bisa memulihkan frasa sandi jika Anda lupa.

Lihat juga: [FAQ Lokasi & Kesehatan](/id/docs/faq/location-health) dan [Kebijakan Privasi](/id/docs/legal/privacy).
