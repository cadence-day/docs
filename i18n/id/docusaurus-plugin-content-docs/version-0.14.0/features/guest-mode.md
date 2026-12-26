# Memakai Cadence tanpa akun {#using-cadence-without-an-account}

Di iPhone, Anda bisa mulai memakai Cadence tanpa mendaftar. Di layar pertama, ketuk **Mulai memakai Cadence**. Semua yang Anda catat tetap di iPhone Anda. Anda bisa membuat akun nanti, dari Pengaturan, jika Anda ingin data Anda ada di perangkat lain.

Mode tamu hanya tersedia di iPhone. Aplikasi web tetap memerlukan akun.

## Apa yang bisa dilakukan tamu {#what-a-guest-can-do}

- Mencatat jam, menambahkan catatan, dan melihatnya di **Kalender**.
- Memilih sekumpulan aktivitas awal saat penyiapan, lalu menambah, mengganti nama, dan menghapus aktivitas Anda sendiri.

Tamu punya tab **Catat**, **Kalender**, dan **Pengaturan**, ditambah tab **Analisis** yang hanya menampilkan pratinjau terkunci.

## Batasan gratis {#free-limits}

Mulai versi 0.14.0, [batasan paket gratis](../faq/cadence-pro.md) berlaku untuk tamu: hingga 9 aktivitas aktif, riwayat bulan berjalan dan 6 bulan sebelumnya, dan tanpa ekstensi. Untuk berlangganan Cadence Pro, buat akun terlebih dulu.

## Apa yang tidak dimiliki tamu {#what-a-guest-doesnt-have}

- **Tanpa sinkronisasi.** Tidak ada yang disalin ke server dan tidak ada yang sampai ke aplikasi web atau perangkat lain.
- **Tanpa ekspor.** Ekspor di Pengaturan diperuntukkan bagi akun.
- **Tanpa ekstensi.** Lokasi dan Apple Health mati untuk tamu.
- **Tanpa modul atau momen.**
- **Tanpa grafik Analisis dan tanpa tab Profil.**
- **Tanpa pemulihan.** Data Anda hanya ada di iPhone ini. Jika Anda kehilangan atau mengganti ponsel, atau menghapus aplikasi, data itu tidak bisa dikembalikan. Cadence tidak bisa memulihkannya untuk Anda, karena Cadence tidak pernah memiliki salinannya.

## Di mana data Anda berada {#where-your-data-is}

Aktivitas, jam, catatan, modul, dan momen Anda berada dalam basis data di iPhone Anda. Nama aktivitas dan teks catatan dienkripsi sebelum disimpan, dengan kunci yang tetap di iPhone Anda. Seperti data aplikasi lainnya, basis data itu bisa menjadi bagian dari cadangan iPhone Anda sendiri (misalnya Cadangan iCloud, jika Anda memakainya). Apakah kuncinya ikut kembali saat Anda memulihkan cadangan ke iPhone baru belum kami pastikan, jadi jangan mengandalkannya.

Tamu tidak masuk, sehingga Cadence tidak membuat permintaan masuk atau akun. Aplikasi membuat satu jenis permintaan: mengunduh daftar publik jenis modul dan momen, serta preset aktivitas. Permintaan itu tidak membawa akun dan tidak membawa data Anda. Permintaan itu memang sampai ke server kami, sehingga, seperti permintaan apa pun, alamat IP Anda terlihat oleh server.

## Hapus data Anda {#delete-your-data}

**Pengaturan → Hapus data di iPhone ini** menghapus aktivitas, jam, catatan, modul, dan momen Anda dari iPhone ini. Anda diminta mengonfirmasi, dan ini tidak bisa dibatalkan. Kunci enkripsi Anda tetap di iPhone.

## Buat akun nanti {#create-an-account-later}

**Pengaturan → Buat akun** membuka penjelasan singkat lebih dulu. Jika Anda lanjut, Anda mendaftar, lalu Cadence mengenkripsi data Anda lagi untuk akun baru Anda dan menyalinnya ke akun itu, sehingga Anda bisa membukanya di web dan di perangkat lain. Tidak ada yang dihapus dari iPhone. Jika pengunggahan terputus, data Anda tetap di iPhone, dan Pengaturan menawarkan **Selesaikan penyiapan sinkronisasi** agar Anda bisa mencoba lagi.

Jika Anda masuk ke akun yang sudah punya data:

- Cadence meminta Anda **menautkan iPhone ini** ke enkripsi akun itu lebih dulu. Tidak ada yang dipindahkan sampai Anda melakukannya.
- Cadence tidak pernah menimpa apa yang sudah ada di akun. Jika satu jam di iPhone Anda bertumpang tindih dengan satu jam di akun, kedua versinya disimpan sebagai konflik sinkronisasi dan Anda yang memilih. Jika entri bertumpang tindih dengan cara yang tidak bisa diselesaikan, tidak ada yang dipindahkan dan Cadence memberi tahu Anda.

Untuk rincian tentang apa yang dikumpulkan dan dibagikan Cadence, lihat [Privasi & keamanan](./privacy-security.md) dan [Kebijakan Privasi](../legal/privacy.md).
