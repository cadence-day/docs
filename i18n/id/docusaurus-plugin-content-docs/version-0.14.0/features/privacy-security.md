# Privasi & keamanan {#privacy--security}

[Buka pengaturan Enkripsi di Cadence](https://app.cadence.day/settings/encryption) ([cara kerja tautan ini](../intro.md#open-cadence))

Bagaimana Cadence menyimpan dan melindungi data Anda, dengan kata-kata sederhana. [Kebijakan Privasi](/id/docs/legal/privacy) adalah versi lengkap yang mengikat.

## Data Anda berada di iPhone Anda {#your-data-lives-on-your-iphone}

Cadence mengutamakan lokal. Aktivitas, jam, catatan, dan pelacak Anda disimpan dalam basis data di iPhone Anda. Menyalinnya ke akun Cadence Anda bersifat opsional: itulah **Sinkronisasi cloud** (Pengaturan → Umum), dan fitur ini **mati secara bawaan**.

Bahkan dengan Sinkronisasi cloud mati, akun, proses masuk, dan kunci enkripsi Anda memakai server Cadence. Lihat [Sinkronisasi cloud & perangkat](/id/docs/faq/sync-and-devices).

## Apa yang dienkripsi {#what-is-encrypted}

**Dienkripsi end-to-end** (dienkripsi di perangkat Anda, hanya bisa dibaca di perangkat Anda):

- nama aktivitas;
- teks catatan.

**Tidak dienkripsi end-to-end**:

- waktu jam yang Anda catat, dan aktivitas mana yang dimiliki masing-masing;
- warna dan ikon aktivitas;
- entri modul dan momen (misalnya suasana hati, atau judul dan penilaian film);
- detail akun Anda (nama, email, foto profil).

Saat Sinkronisasi cloud menyala, data ini dikirim melalui koneksi terenkripsi (TLS) dan disimpan oleh penyedia basis data kami, yang mengenkripsinya saat disimpan (at rest). Hanya kolom yang dienkripsi end-to-end yang tidak bisa kami baca.

### Cara kerja enkripsi {#how-the-encryption-works}

- Setiap perangkat punya kuncinya sendiri, disimpan di Keychain iPhone.
- Teks dienkripsi dengan **AES-256-GCM**. Kunci untuk setiap potongan teks dibungkus untuk setiap perangkat Anda dengan kesepakatan kunci **X25519**, sehingga setiap perangkat yang tertaut bisa membacanya.
- Perangkat Anda hanya mempublikasikan kunci **publik** ke Cadence. Kunci privat tidak pernah dikirim kepada kami dalam bentuk yang bisa kami baca.
- Format lama dari versi aplikasi sebelumnya masih dibaca, dan ditingkatkan bila memungkinkan.

Anda bisa melihat kunci Anda, sidik jari perangkat ini, dan cara kerjanya di **Pengaturan → Privasi → Enkripsi**.

![Pengaturan, Enkripsi: bagian "Perangkat ini" dengan Tautkan perangkat baru](/img/app/settings-encryption.webp)

### Menautkan perangkat baru {#linking-a-new-device}

Perangkat baru tidak bisa membaca nama dan catatan terenkripsi Anda sampai Anda menautkannya:

1. Di perangkat baru, masuk. Cadence menampilkan **Tautkan perangkat ini** dengan kode QR.
2. Di perangkat yang sudah punya data Anda, buka **Pengaturan → Enkripsi → Tautkan perangkat baru** lalu pindai kodenya.
3. Pastikan kode yang tampil di kedua perangkat sama, lalu ketuk **Konfirmasi & tautkan**.

![Tautkan perangkat baru: tempel kode atau pindai kode QR yang tampil di perangkat baru](/img/app/encryption-link-new-device.webp)

Jika Anda melewati penautan (**Lanjutkan tanpa menautkan**), nama dan catatan terenkripsi dari perangkat Anda yang lain mungkin tampil sebagai "Tidak bisa didekripsi" di perangkat baru sampai Anda menautkannya.

## Ekstensi {#extensions}

Ekstensi bersifat opsional dan memerlukan akun.

**Kalender, Lokasi, dan Apple Health** membaca data di iPhone Anda. Apa yang mereka baca **tetap di iPhone Anda dan tidak pernah diunggah**.

- **Kalender** menampilkan acara kalender iPhone Anda di samping jam Anda. Cadence tidak menyimpan atau mengubahnya.
- **Lokasi** menyimpan di mana Anda berada saat Anda mencatat satu jam.
- **Apple Health**: Cadence bisa membaca detak jantung, detak jantung istirahat, variabilitas detak jantung, langkah, jarak berjalan dan berlari, jarak bersepeda, lantai yang didaki, menit olahraga, jam berdiri, energi aktif, tidur, latihan, dan menit mindful. Anda memilih yang mana di lembar izin iOS. Cadence tidak pernah menulis ke Apple Health.

**Linear** menghubungkan akun Linear Anda, hanya-baca, dan menampilkan isu yang ditugaskan kepada Anda yang Anda mulai atau selesaikan dalam satu jam. iPhone Anda bertanya langsung ke Linear; proses masuk melewati server Cadence, yang tidak menyimpan proses masuk itu.

**Strava, GitHub, dan Spotify** dihubungkan dengan cara yang sama, hanya-baca; apa yang diterima iPhone Anda dari mereka ditampilkan kepada Anda dan tidak disimpan. Lihat [Ekstensi](/id/docs/features/extensions) dan [Kebijakan Privasi](/id/docs/legal/privacy).

## Akses dukungan {#support-access}

Mulai versi 0.14.0, tim dukungan kami hanya bisa melihat aplikasi Anda setelah Anda mengizinkannya, untuk waktu yang terbatas. Tampilannya hanya-baca dan disamarkan: tanpa nama aktivitas, catatan, atau entri modul. Anda juga bisa mengirim laporan yang Anda lihat lengkap terlebih dulu. Lihat [Mendapatkan bantuan di aplikasi](../faq/troubleshooting.md#getting-help-in-the-app).

[Kebijakan Privasi](/id/docs/legal/privacy) memuat rinciannya. Lihat juga [Lokasi & Apple Health](/id/docs/features/extensions).

## Analitik dan diagnostik {#analytics-and-diagnostics}

- **PostHog** menerima peristiwa penggunaan anonim dari aplikasi iPhone (misalnya aplikasi dibuka, layar dilihat) dengan informasi perangkat dan versi aplikasi. PostHog tidak pernah menerima konten, nama, atau email Anda.
- **Sentry** menerima laporan saat aplikasi mogok atau mengalami kesalahan, termasuk kegagalan mengenkripsi atau mendekripsi, tanpa kunci, data terenkripsi, atau konten Anda.
- **RevenueCat** (mulai versi 0.14.0) menerima pengenal akun dan informasi pembelian Anda untuk mengetahui apakah Cadence Pro aktif.
- **Expo** menerima pengukuran kinerja aplikasi, seperti waktu mulai.

Kami tidak menjual data Anda, tidak menampilkan iklan, dan tidak melacak Anda di aplikasi lain.

## Kendali Anda {#your-controls}

- **Sinkronisasi cloud**: nyala atau mati, kapan saja (Pengaturan → Umum).
- **Kalender, Lokasi, dan Apple Health**: matikan (Pengaturan → Ekstensi). Di sana Anda juga bisa menghapus riwayat lokasi dan Kesehatan.
- **Linear**: putuskan (Pengaturan → Ekstensi → Linear). Lakukan ini sebelum Anda menghapus aplikasi, karena menghapus aplikasi saja mungkin tidak menghapus proses masuk Linear.
- **Ekspor**: **Ekspor semua data** (Pengaturan → Umum) menyimpan aktivitas, jam, catatan, dan pelacak Anda dari iPhone sebagai sebuah file (ZIP jika catatan Anda punya gambar). **Ekspor semua data ekstensi** (Pengaturan → Ekstensi) menyimpan riwayat lokasi dan Kesehatan Anda ke file yang dilindungi frasa sandi.
- **Hapus akun Anda**: Pengaturan → Akun → **Hapus akun**. Proses masuk Anda dihapus saat itu juga dan data di akun Cadence Anda dihapus permanen 7 hari kemudian. Ini tidak bisa dibatalkan. Data di iPhone Anda dihapus saat Anda menghapus aplikasi.

## Melaporkan masalah keamanan {#reporting-a-security-issue}

Menemukan kerentanan? Mohon kirim email ke [admin@cadence.day](mailto:admin@cadence.day) alih-alih mengunggahnya secara publik, dengan deskripsi dan langkah untuk mereproduksinya.
