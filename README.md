# Papan Status Tim

Aplikasi web sederhana untuk tim kecil menampilkan & update status kerja secara real-time.

## Fitur

✓ **Satu layar, satu status per orang** — setiap anggota tim punya satu baris berisi: nama, status (Belum Mulai / Dikerjakan / Selesai), tugas singkat, dan kapan terakhir diubah.

✓ **Setiap orang hanya bisa ubah baris miliknya** — pilih nama di awal, tersimpan di HP, tidak perlu login ulang.

✓ **Semua orang bisa lihat semua data** — tampilan publik tanpa permission.

✓ **Real-time polling** — perubahan dari HP lain muncul otomatis setiap 5 detik (tanpa manual refresh).

✓ **Mobile-first UI** — font besar, tombol besar, warna status intuitif (merah/kuning/hijau).

## Setup & Deploy

### 1. Setup Upstash Redis di Vercel

1. Kunjungi https://vercel.com/integrations/upstash
2. Klik "Add Integration"
3. Login dengan akun Vercel kamu
4. Pilih project kamu (atau buat project baru di Vercel)
5. Tunggu Upstash selesai setup — env var `KV_REST_API_URL` & `KV_REST_API_TOKEN` akan otomatis ditambahkan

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

**"Database belum terhubung"**
- Pastikan `KV_REST_API_URL` & `KV_REST_API_TOKEN` sudah set di Vercel env var.
- Deploy ulang setelah set env var.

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
