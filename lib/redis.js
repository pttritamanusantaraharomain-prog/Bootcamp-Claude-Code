import { Redis } from "@upstash/redis";

// Vercel Marketplace (integrasi Upstash) mengisi otomatis KV_REST_API_URL /
// KV_REST_API_TOKEN. Kalau kamu setup Upstash langsung (bukan lewat Vercel
// Marketplace), nama env var-nya biasanya UPSTASH_REDIS_REST_URL / TOKEN —
// keduanya didukung di sini supaya tidak perlu rename manual.
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

let redis = null;

export function getRedis() {
  if (!url || !token) {
    throw new Error(
      "Database belum terhubung. Set env var KV_REST_API_URL & KV_REST_API_TOKEN di Vercel (lihat README)."
    );
  }
  if (!redis) {
    redis = new Redis({ url, token });
  }
  return redis;
}

export const STATUS_KEY = "papan-status-tim:v1";
