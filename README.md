# Papan Status Tim

Aplikasi web sederhana untuk tim kecil menampilkan & update status kerja secara real-time.

## Fitur

✓ **Satu layar, satu status per orang** — setiap anggota tim punya satu baris berisi: nama, status (Belum Mulai / Dikerjakan / Selesai), tugas singkat, dan kapan terakhir diubah.

✓ **Setiap orang hanya bisa ubah baris miliknya** — pilih nama di awal, tersimpan di HP, tidak perlu login ulang.

✓ **Semua orang bisa lihat semua data** — tampilan publik tanpa permission.

✓ **Real-time polling** — perubahan dari HP lain muncul otomatis setiap 5 detik (tanpa manual refresh).

✓ **Mobile-first UI** — font besar, tombol besar, warna status intuitif (merah/kuning/hijau).

## Setup & Deploy

### 1. Hubungkan database (Upstash Redis) di Vercel

Kamu **tidak perlu menyalin URL atau token apa pun**. Vercel mengisinya otomatis saat database dihubungkan ke project.

**A. Buat database** (lewati kalau sudah punya)

1. Buka https://vercel.com/marketplace/upstash dan klik **Install**.
2. Pilih produk **Upstash for Redis**, lalu pilih region dan paket.
3. Isi nama database, lalu klik **Create**.

**B. Hubungkan database ke project**

1. Di dashboard Vercel, buka **Storage** dan pilih database kamu.
2. Buka **Projects**, lalu klik **Connect Project**.
3. Pilih project aplikasi ini. Centang **Production** dan **Preview**.
4. Biarkan **Connection Name** kosong. Kalau diisi, nama env var berubah dan aplikasi tidak menemukannya.
5. Klik **Connect**.

**C. Deploy ulang (wajib)**

Deployment lama tidak ikut mendapat env var baru.

1. Buka project kamu, lalu **Deployments**.
2. Di deployment teratas, klik **⋯** lalu **Redeploy**, dan konfirmasi.
3. Tunggu sampai statusnya **Ready**, lalu buka lagi aplikasinya.

Kalau database belum terhubung, aplikasi menampilkan langkah-langkah ini di layar.

Referensi: [Vercel: Add a Native Integration](https://vercel.com/docs/integrations/install-an-integration/product-integration), [Vercel: Managing Deployments](https://vercel.com/docs/deployments/managing-deployments), [Upstash: Vercel Integration](https://upstash.com/docs/redis/howto/vercelintegration).

### 2. Customize Daftar Anggota Tim

Edit file `config/team-members.js` dan ganti nama-nama di array `TEAM_MEMBERS`:

```javascript
export const TEAM_MEMBERS = [
  "Andi",      // Ganti dengan nama team member pertama
  "Budi",      // Ganti dengan nama team member kedua
  // ... dst
];
```

Boleh 5-10 nama. Setiap nama harus unik.

### 3. Deploy ke Vercel

```bash
git add .
git commit -m "Customized team members"
git push origin <branch-kamu>
```

Buka https://vercel.com dan klik "Deploy" dari branch kamu. Vercel akan otomatis detect Next.js dan deploy.

Setelah selesai, kamu dapat URL public seperti `https://papan-status-tim-xxxxx.vercel.app`.

### 4. Buka dari HP atau Laptop

Bagikan URL ke tim kamu. Mereka buka dari browser HP (atau laptop), pilih nama mereka, dan siap pakai.

**Tidak perlu download app, tidak perlu login, tidak perlu setup lagi.**

## Cara Pakai

1. **Pertama kali buka:** pilih nama kamu dari dropdown, klik "Lanjut".
2. **Edit status:** di baris kamu, klik salah satu status button (Belum Mulai / Dikerjakan / Selesai).
3. **Masukkan tugas:** ketik tugas singkat di input field (max 60 karakter).
4. **Simpan:** klik tombol "Simpan" untuk update.
5. **Lihat status orang lain:** scroll ke bawah, lihat semua tim member. Status mereka otomatis muncul/update setiap 5 detik.
6. **Ganti user (pakai HP berbeda):** klik "Bukan kamu? Ganti" untuk pilih nama lain.

## Testing Lokal

Untuk development, kamu perlu mock Upstash Redis atau setup Upstash gratis account sendiri.

**Dengan mock server (untuk quick test):**

```bash
# Terminal 1: mock upstash server
node /tmp/pwtest/mock-upstash.mjs

# Terminal 2: dev server
KV_REST_API_URL=http://localhost:8899 \
KV_REST_API_TOKEN=test-token \
npm run dev
```

Buka http://localhost:3000.

**Dengan Upstash real account:**

1. Daftar di https://upstash.com
2. Buat database Redis
3. Copy `KV_REST_API_URL` & `KV_REST_API_TOKEN` dari dashboard
4. Set env var:
   ```bash
   export KV_REST_API_URL="..." KV_REST_API_TOKEN="..."
   npm run dev
   ```

## File Structure

```
.
├── config/
│   └── team-members.js       ← Daftar nama tim (edit di sini)
├── lib/
│   ├── redis.js              ← Redis client setup
│   ├── status.js             ← Status constants & helpers
│   └── relative-time.js      ← Format waktu ("diubah 2 jam lalu")
├── components/
│   └── StatusCard.js         ← React component untuk satu baris (edit atau view)
├── app/
│   ├── page.js               ← Main UI (name picker + board)
│   ├── api/status/route.js   ← API: GET semua status, POST update satu orang
│   └── layout.js             ← Root layout
└── package.json
```

## Environment Variables

Vercel Marketplace (integrasi Upstash) otomatis set:
- `KV_REST_API_URL` — URL endpoint Upstash Redis
- `KV_REST_API_TOKEN` — Token autentikasi

Kalau kamu setup Upstash manual (bukan via Vercel Marketplace), gunakan:
- `UPSTASH_REDIS_REST_URL` (bukan `KV_REST_API_URL`)
- `UPSTASH_REDIS_REST_TOKEN` (bukan `KV_REST_API_TOKEN`)

Script di `lib/redis.js` support keduanya.

## Limitations (Sengaja Tidak Ada)

- ❌ Tidak ada tambah/hapus anggota dari UI — harus edit `config/team-members.js`
- ❌ Tidak ada multiple tugas per orang — satu orang, satu status, satu tugas aktif
- ❌ Tidak ada notifikasi / reminder / WhatsApp integration
- ❌ Tidak ada histori status sebelumnya
- ❌ Tidak ada dashboard / statistik / filter
- ❌ Tidak ada role admin atau dark mode

Ini fitur, bukan bug. Prioritas: **kesederhanaan & cepat build**. Kalau butuh feature lain, tanya dulu sebelum code.

## Troubleshooting

**"Database belum terhubung"** (kode `DB_NOT_CONFIGURED`)

Aplikasi tidak menemukan env var database.
- Buka project kamu > **Settings** > **Environment Variables**. Harus ada `KV_REST_API_URL` dan `KV_REST_API_TOKEN`.
- Belum ada: ikuti Setup langkah 1B, lalu 1C.
- Sudah ada: biasanya deployment dibuat sebelum database dihubungkan. Cukup deploy ulang (langkah 1C).
- Namanya berawalan lain, misalnya `DB1_KV_REST_API_URL`: hubungkan ulang dengan **Connection Name** kosong.
- Punya lebih dari satu project Vercel untuk repo ini: pastikan yang kamu cek adalah project dari alamat yang kamu buka.

**"Database tidak bisa dihubungi"** (kode `DB_CONNECTION_FAILED`)

Env var sudah ada, tetapi database menolak atau tidak menjawab.
- Tunggu satu menit, lalu klik **Coba lagi**.
- Buka **Storage** di Vercel dan cek apakah databasenya masih ada. Upstash [menghapus database gratis yang tidak menerima permintaan sekitar 30 hari](https://upstash.com/docs/redis/help/faq), setelah mengirim email peringatan. Env var lamanya bisa tetap tertinggal di project.
- Kalau sudah tidak ada: buat database baru dan hubungkan (langkah 1A dan 1B), lalu deploy ulang (langkah 1C).
- Kalau Vercel menolak karena nama env var sudah dipakai: buka project > **Settings** > **Environment Variables**, hapus variabel berawalan `KV_` dan `REDIS_URL` yang lama, lalu hubungkan lagi.

**Nilai env var tidak terlihat di Vercel**
- Itu normal. Nilainya disembunyikan karena bersifat rahasia, dan kamu tidak perlu melihat atau menyalinnya.
- Jangan kirim token lewat chat atau menyimpannya di repo.

**Nama tidak muncul di dropdown**
- Edit `config/team-members.js`, commit, push, dan tunggu Vercel deploy ulang.

**Update dari HP lain tidak muncul**
- App polling setiap 5 detik. Tunggu sebentar atau klik "Perbarui" manual.
- Kalau masih tidak muncul, refresh halaman.

**"Menyimpan..." tombol stuck**
- Biasanya koneksi bermasalah. Cek internet kamu.
- Cek browser console (F12) untuk error detail.

## License

Public domain (pakai sesuka hati).
