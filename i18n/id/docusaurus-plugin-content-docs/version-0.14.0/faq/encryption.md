---
sidebar_position: 5
---

# Enkripsi & keamanan {#encryption--security}

[Buka pengaturan Enkripsi di Cadence](https://app.cadence.day/settings/encryption) ([cara kerja tautan ini](../intro.md#open-cadence))

## Apakah data saya dienkripsi? {#is-my-data-encrypted}

Sebagian, dan secara tepat:

- **Nama aktivitas** dan **teks catatan** **dienkripsi end-to-end**: dienkripsi di perangkat Anda, hanya bisa dibaca di perangkat Anda yang tertaut. Kami tidak bisa membacanya.
- **Yang lainnya tidak dienkripsi end-to-end**: waktu jam yang Anda catat, aktivitas mana yang dimiliki setiap jam, warna dan ikon aktivitas, entri modul dan momen (seperti suasana hati, atau judul dan penilaian film), serta detail akun Anda.

Semua lalu lintas ke Cadence memakai TLS, dan penyedia basis data kami mengenkripsi data yang tersimpan (at rest).

## Enkripsi apa yang dipakai Cadence? {#which-encryption-does-cadence-use}

AES-256-GCM untuk teks, dengan kunci setiap potongan teks dibungkus untuk setiap perangkat Anda memakai X25519. Format lama dari versi sebelumnya masih dibaca dan ditingkatkan. Selengkapnya di [Privasi & keamanan](/id/docs/features/privacy-security#how-the-encryption-works).

## Di mana kunci saya? {#where-are-my-keys}

Di Keychain iPhone Anda. Setiap perangkat punya kuncinya sendiri. Perangkat Anda hanya mempublikasikan kunci publiknya ke Cadence. Anda bisa melihatnya di **Pengaturan → Privasi → Enkripsi**.

## Bagaimana cara memakai data saya di perangkat baru? {#how-do-i-use-my-data-on-a-new-device}

Tautkan perangkat itu:

1. Masuk di perangkat baru. Perangkat itu menampilkan **Tautkan perangkat ini** dan sebuah kode QR.
2. Di perangkat yang sudah punya data Anda: **Pengaturan → Enkripsi → Tautkan perangkat baru**, lalu pindai kodenya.
3. Pastikan kedua perangkat menampilkan kode yang sama, lalu ketuk **Konfirmasi & tautkan**.

## Mengapa saya melihat "Tidak bisa didekripsi"? {#why-do-i-see-unable-to-decrypt}

Perangkat yang sedang Anda pakai tidak punya kunci yang dipakai untuk mengenkripsi teks itu, biasanya karena belum ditautkan ke perangkat Anda yang lain. Tautkan (lihat di atas). Cadence tidak pernah menimpa teks terenkripsi dalam keadaan itu, jadi setelah ditautkan teksnya bisa dibaca kembali.

## Apa yang terjadi jika saya kehilangan semua perangkat saya? {#what-happens-if-i-lose-all-my-devices}

Kunci enkripsi Anda hanya ada di perangkat Anda. Jika setiap perangkat yang menyimpannya hilang, kami tidak bisa memulihkan nama aktivitas dan teks catatan Anda. Semua yang tidak dienkripsi end-to-end tetap ada di akun Anda jika Sinkronisasi cloud menyala.

## Bisakah karyawan Cadence melihat data saya? {#can-cadence-employees-see-my-data}

Bukan nama aktivitas atau teks catatan Anda. Data yang tidak dienkripsi end-to-end dan yang Anda sinkronkan ke akun Anda dilindungi dengan kendali akses, tetapi secara teknis bisa dibaca di server kami. (Apa yang bisa dilihat tim dukungan di aplikasi dijelaskan di atas.) Data yang tidak pernah Anda sinkronkan sama sekali tidak ada di server kami.

## Apakah data Lokasi atau Kesehatan dienkripsi? {#is-location-or-health-data-encrypted}

Data itu tidak pernah meninggalkan iPhone Anda, jadi tidak diunggah dalam bentuk apa pun. Di perangkat, data itu dilindungi oleh iOS. Lihat [Lokasi & Kesehatan](/id/docs/faq/location-health).

## Bisakah tim dukungan melihat aplikasi saya? {#can-support-look-at-my-app}

Mulai versi 0.14.0, hanya jika Anda mengizinkannya, untuk waktu yang terbatas. Tampilannya hanya-baca dan tidak pernah memperlihatkan nama aktivitas, catatan, atau apa yang Anda masukkan di modul. Lihat [Mendapatkan bantuan di aplikasi](./troubleshooting.md#getting-help-in-the-app).

## Apakah data saya dibagikan kepada pihak ketiga? {#is-my-data-shared-with-third-parties}

Kami tidak menjual atau membagikan data Anda untuk periklanan. Kami memakai beberapa penyedia layanan untuk menjalankan Cadence (proses masuk, basis data, analitik, diagnostik, dan, mulai versi 0.14.0, status langganan), yang tercantum di [Kebijakan Privasi](/id/docs/legal/privacy#service-providers).

## Bagaimana cara melaporkan masalah keamanan? {#how-do-i-report-a-security-issue}

Kirim email ke [admin@cadence.day](mailto:admin@cadence.day) dengan deskripsi dan langkah untuk mereproduksinya. Mohon jangan mengunggahnya secara publik.
