// Ubah timestamp (ms) jadi teks seperti "diubah 2 jam lalu".
export function formatRelativeTime(timestampMs, now = Date.now()) {
  if (!timestampMs) return "belum pernah diubah";

  const diffSeconds = Math.max(0, Math.round((now - timestampMs) / 1000));

  if (diffSeconds < 60) return "diubah baru saja";

  const diffMinutes = Math.round(diffSeconds / 60);
  if (diffMinutes < 60) {
    return `diubah ${diffMinutes} menit lalu`;
  }

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) {
    return `diubah ${diffHours} jam lalu`;
  }

  const diffDays = Math.round(diffHours / 24);
  return `diubah ${diffDays} hari lalu`;
}
