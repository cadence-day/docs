# Kalender {#calendar}

[Buka Kalender di Cadence](https://app.cadence.day/calendar) ([cara kerja tautan ini](../intro.md#open-cadence))

import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

Tab Kalender menampilkan semua yang sudah Anda catat, dari bulan-bulan sekilas pandang hingga satu hari saja. Labelnya di bilah tab mengikuti skala yang sedang Anda lihat: **Bulan**, **Minggu**, atau **Hari**.

<HowItWorksClip scene="week" label="Cara kerjanya: tampilan Minggu pada Kalender">
  Setiap baris adalah satu hari dan setiap kolom satu jam. Ketuk satu jam untuk melihat rinciannya, cubit untuk beralih antara Minggu dan Bulan, dan ketuk tanggal untuk membuka hari itu.
</HowItWorksClip>

![Kalender dengan bulan-bulan sekilas pandang: setiap hari adalah satu baris berisi 24 jam berwarna](/img/app/calendar-year.webp)

## Tiga skala: Bulan, Minggu, Hari {#three-scales-month-week-day}

- **Bulan**: daftar ringkas minggu-minggu di bawah nama bulan. Setiap hari adalah baris tipis berisi 24 jam, diwarnai menurut aktivitas yang Anda catat pada setiap jam. Ini cara tercepat untuk melihat ritme Anda selama berbulan-bulan.
- **Minggu**: baris yang sama, lebih tinggi, dengan judul minggu dan label hari. Jam di sepanjang bagian atas terbaca 00, 06, 12, 18, atau label 12 jam jika Anda mengatur **Pengaturan → Umum → Format waktu** ke **12 j**.
- **Hari**: satu hari sebagai daftar jam, dengan deretan tanggal minggu itu di bagian atas.

![Kalender dalam skala Minggu: satu baris per hari, satu kolom per jam](/img/app/calendar-week.webp)

### Berpindah skala {#switching-scales}

- **Cubit**: bentangkan dua jari untuk memperbesar (Bulan → Minggu → Hari) dan cubit untuk memperkecil. Tampilan menyesuaikan ke skala terdekat saat Anda melepaskan jari.
- **Menu**: gunakan menu skala di sudut kanan atas dan pilih **Bulan**, **Minggu**, atau **Hari**.
- **Ketuk tanggal** (hari dalam seminggu dan angkanya) di Minggu untuk membuka hari itu.

### Di skala Minggu {#in-the-week-scale}

- **Ketuk satu jam** untuk melihat rinciannya.
- **Geser ke kanan pada satu hari** dan ketuk ikon pensil untuk mengeditnya di Catat.
- **Geser ke kiri pada satu hari** untuk melihat [modul](/id/docs/features/trackers) Anda di samping setiap hari. Geser kembali untuk menutupnya.

## Menelusuri waktu {#moving-through-time}

- Gulir ke atas untuk menuju lebih jauh ke belakang. Riwayat Anda mundur sejauh yang pernah Anda catat. Mulai versi 0.14.0, paket gratis menampilkan bulan ini dan 6 bulan sebelumnya; [Cadence Pro](../faq/cadence-pro.md) menampilkan semuanya, dan akun yang sudah ada dikecualikan.
- Di Hari, seret dari tepi kiri atau kanan layar untuk menuju hari sebelumnya atau berikutnya.
- Ketuk **Hari ini** untuk melompat kembali ke masa kini.

**Hari ini selalu menjadi hari terbaru.** Cadence merekam apa yang sudah terjadi, bukan apa yang direncanakan, jadi tidak ada hari mendatang untuk digulir dan tidak ada perencanaan ke depan.

## Di skala Hari {#in-the-day-scale}

- **Ketuk satu jam** untuk membuka [rinciannya](./activity-tracking.md#details-of-an-hour): aktivitas, entri pelacak, catatan, dan widget dari ekstensi Anda.
- Di iPhone, mulai versi 0.14.0, kartu modul Anda berada dalam satu baris di atas jam-jam (**Pengaturan → Pelacakan → Modul → Layar hari**).
- **Geser ke kiri pada satu jam** untuk menulis catatan untuknya.

Lihat [Mencatat waktu Anda](/id/docs/features/activity-tracking) dan [Catatan](/id/docs/features/note-taking).

## Apakah ada tampilan Bulan? {#is-there-a-month-view}

Ada: **Bulan** adalah skala Kalender yang paling diperkecil. Untuk angka satu bulan, gunakan tab **Analisis** dan pilih **Bulan** sebagai periodenya. Lihat [Analisis](/id/docs/features/analytics).

## Di mana aplikasi terbuka? {#where-does-the-app-open}

**Pengaturan → Umum → Buka di** menentukan apakah Cadence terbuka di Kalender atau di **Catat**.
