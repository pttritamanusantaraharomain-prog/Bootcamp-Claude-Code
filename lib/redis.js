import { Redis } from "@upstash/redis";

// Vercel Marketplace (integrasi Upstash) mengisi otomatis KV_REST_API_URL /
// KV_REST_API_TOKEN. Kalau kamu setup Upstash langsung (bukan lewat Vercel
// Marketplace), nama env var-nya biasanya UPSTASH_REDIS_REST_URL / TOKEN —
// keduanya didukung di sini supaya tidak perlu rename manual.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

// Kode error yang dikirim API supaya halaman bisa menampilkan panduan yang tepat.
export const DB_NOT_CONFIGURED = "DB_NOT_CONFIGURED";
export const DB_CONNECTION_FAILED = "DB_CONNECTION_FAILED";

class DatabaseNotConfiguredError extends Error {}

let redis = null;

export function getRedis() {
  if (!url || !token) {
    throw new DatabaseNotConfiguredError();
  }
  if (!redis) {
    redis = new Redis({ url, token });
  }
  return redis;
}

export const STATUS_KEY = "papan-status-tim:v1";

// Ubah error database menjadi respons yang aman ditampilkan. Pesan asli dari
// library tidak pernah diteruskan karena bisa memuat URL atau detail database.
export function databaseErrorResponse(err) {
  if (err instanceof DatabaseNotConfiguredError) {
    return Response.json(
      { code: DB_NOT_CONFIGURED, error: "Database belum terhubung." },
      { status: 503 }
    );
  }
  console.error("Koneksi database gagal:", err?.name || "Error");
  return Response.json(
    { code: DB_CONNECTION_FAILED, error: "Database tidak bisa dihubungi." },
    { status: 503 }
  );
}
