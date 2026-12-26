# Sinkronisasi cloud & perangkat {#cloud-sync--devices}

[Buka pengaturan Umum di Cadence](https://app.cadence.day/settings/general) ([cara kerja tautan ini](../intro.md#open-cadence))

Di mana data Anda berada, apa yang dilakukan Sinkronisasi cloud, dan cara memakai Cadence di lebih dari satu perangkat.

## Di mana data saya disimpan? {#where-is-my-data-stored}

Di iPhone Anda. Cadence menyimpan aktivitas, slot waktu, catatan, dan pelacak Anda dalam basis data di perangkat, sehingga aplikasi berfungsi tanpa koneksi dan tidak ada yang perlu diunggah.

Menyalin data itu ke akun Cadence Anda bersifat opsional. Itulah yang dilakukan **Sinkronisasi cloud**.

## Apa itu Sinkronisasi cloud? {#what-is-cloud-sync}

**Sinkronisasi cloud** menyalin aktivitas, catatan, pelacak, dan slot waktu Anda ke akun Cadence Anda dan menjaganya tetap mutakhir. Anda menemukannya di **Pengaturan → Umum → Sinkronisasi cloud**.

![Pengaturan, Umum: bagian Sinkronisasi cloud dengan sakelar "Sinkronkan ke cloud"](/img/app/settings-general-cloud-sync.webp)

Fitur ini **mati secara bawaan**.

## Apa yang terjadi saat Sinkronisasi cloud mati? {#what-happens-when-cloud-sync-is-off}

Ini adalah "mode lokal":

- Aktivitas, catatan, pelacak, dan slot waktu Anda **tetap di iPhone Anda**. Semuanya tidak diunggah.
- **Akun, proses masuk, dan kunci enkripsi Anda tetap memakai server Cadence**. Anda tetap memerlukan akun dan koneksi untuk masuk.
- Beberapa wawasan yang dihitung di server memerlukan Sinkronisasi cloud dalam keadaan menyala.
- Jika Anda kehilangan iPhone, data yang hanya ada di sana tidak bisa kami pulihkan. Cadangan iPhone Anda sendiri (misalnya Cadangan iCloud) tetap menyertakannya.

## Apa yang terjadi saat saya menyalakan Sinkronisasi cloud? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence meminta Anda mengonfirmasi.
2. Semua yang Anda rekam saat sinkronisasi mati **diunggah** ke akun Anda.
3. Riwayat akun Anda yang sudah ada **disalin ke iPhone Anda**.
4. Layar **Menyinkronkan data Anda** menampilkan kemajuannya, langkah demi langkah. Anda bisa mengetuk **Lanjutkan di latar belakang** dan terus memakai aplikasi.

Setelah itu, perubahan baru diunggah di latar belakang. Tidak ada yang dihapus, dan teks terenkripsi (nama aktivitas dan catatan) tetap terenkripsi persis seperti sebelumnya.

Jika Anda sedang offline, sinkronisasi menunggu dan berlanjut sendiri saat Anda kembali online. Jika ada yang gagal, data Anda tetap aman di iPhone Anda dan Pengaturan menampilkan berapa banyak item yang masih menunggu, dengan tombol **Sinkronkan lagi**.

## Apa yang terjadi saat saya mematikan Sinkronisasi cloud lagi? {#what-happens-when-i-turn-cloud-sync-off-again}

Sinkronisasi berhenti. **Tidak ada yang dihapus**: iPhone Anda menyimpan semuanya, dan apa yang sudah diunggah tetap berada di akun Anda. Perubahan baru tetap di iPhone Anda sampai Anda menyalakan sinkronisasi lagi.

## Mengapa Sinkronisasi cloud menyala sendiri? {#why-did-cloud-sync-turn-itself-on}

Karena Anda masuk ke **aplikasi web Cadence** dengan akun yang sama. Aplikasi web hanya menampilkan apa yang ada di akun Cadence Anda, jadi Cadence menyalakan Sinkronisasi cloud dan memberi tahu Anda dengan pesan "Sinkronisasi cloud sekarang aktif".

Anda bisa mematikannya lagi di **Pengaturan → Umum**. Aplikasi web kemudian berhenti menampilkan data baru dari iPhone Anda.

## Bisakah saya memakai Cadence di beberapa perangkat? {#can-i-use-cadence-on-several-devices}

Bisa, dengan Sinkronisasi cloud menyala dan akun yang sama di setiap perangkat. Dua hal yang perlu diketahui:

- **Tautkan setiap perangkat baru lebih dulu.** Nama aktivitas dan catatan dienkripsi dengan kunci yang berada di perangkat Anda. Perangkat baru baru bisa membacanya setelah Anda menautkannya ke perangkat yang sudah punya kunci, dengan memindai kode QR. Lihat [Enkripsi & keamanan](/id/docs/faq/encryption).
- **Sinkronisasi multi-perangkat masih disempurnakan.** Jangan mengandalkannya dulu untuk menjaga beberapa perangkat tetap selaras sempurna. Jika Anda mengubah jam atau catatan yang sama di dua perangkat, salah satu perubahan mungkin tidak muncul di perangkat lainnya.

Riwayat Lokasi dan Kesehatan tidak pernah disinkronkan. Riwayat itu tetap di iPhone yang merekamnya. Untuk memindahkannya ke iPhone baru, gunakan **Pengaturan → Ekstensi → Ekspor data** dan **Impor data**.

## Apakah Cadence berfungsi secara offline? {#does-cadence-work-offline}

Ya. Semua yang Anda catat disimpan lebih dulu di iPhone Anda. Dengan Sinkronisasi cloud menyala, perubahan diunggah saat Anda kembali online.

## Bagaimana cara menghapus data saya? {#how-do-i-delete-my-data}

- **Satu entri**: hapus di aplikasi.
- **Riwayat Lokasi atau Kesehatan**: **Pengaturan → Ekstensi → Hapus riwayat lokasi** atau **Hapus riwayat kesehatan**.
- **Akun Anda**: **Pengaturan → Akun → Hapus akun**. Ini tidak membatalkan langganan [Cadence Pro](./cadence-pro.md). Proses masuk Anda dihapus saat itu juga, dan data di akun Cadence Anda dihapus permanen 7 hari kemudian. Ini tidak bisa dibatalkan.
- **Data di iPhone Anda**: hapus aplikasinya. Penghapusan akun tidak menghapus salinan di perangkat.

Rinciannya ada di [Kebijakan Privasi](/id/docs/legal/privacy).
