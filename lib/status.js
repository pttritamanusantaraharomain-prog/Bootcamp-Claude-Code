// Definisi 3 status yang diperbolehkan, dipakai di frontend & backend.

export const STATUS_OPTIONS = [
  {
    value: "belum_mulai",
    label: "Belum Mulai",
    color: "#dc2626", // merah
    bg: "#fee2e2",
  },
  {
    value: "dikerjakan",
    label: "Dikerjakan",
    color: "#b45309", // kuning tua (kontras lebih baik dari kuning murni)
    bg: "#fef3c7",
  },
  {
    value: "selesai",
    label: "Selesai",
    color: "#15803d", // hijau
    bg: "#dcfce7",
  },
];

export const DEFAULT_STATUS_VALUE = "belum_mulai";

export function getStatusInfo(value) {
  return (
    STATUS_OPTIONS.find((s) => s.value === value) || STATUS_OPTIONS[0]
  );
}

export const MAX_TASK_LENGTH = 60;
