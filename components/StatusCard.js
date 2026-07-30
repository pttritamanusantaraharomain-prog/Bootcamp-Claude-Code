"use client";

import { useEffect, useState } from "react";
import { STATUS_OPTIONS, MAX_TASK_LENGTH, getStatusInfo } from "@/lib/status";
import { formatRelativeTime } from "@/lib/relative-time";

export default function StatusCard({ member, isMine, onSave, saving }) {
  const [editStatus, setEditStatus] = useState(member.status);
  const [editTask, setEditTask] = useState(member.task);
  const [now, setNow] = useState(() => Date.now());

  // Kalau sedang tidak mengedit baris ini, ikuti data terbaru dari server.
  useEffect(() => {
    function syncFromServer() {
      if (!isMine) {
        setEditStatus(member.status);
        setEditTask(member.task);
      }
    }
    syncFromServer();
  }, [member.status, member.task, isMine]);

  // Perbarui teks "diubah ... lalu" setiap menit tanpa perlu fetch ulang.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const statusInfo = getStatusInfo(isMine ? editStatus : member.status);
  const isDirty =
    isMine && (editStatus !== member.status || editTask !== member.task);

  return (
    <div
      className="rounded-2xl border-2 p-4 shadow-sm"
      style={{
        borderColor: isMine ? statusInfo.color : "#e5e7eb",
        backgroundColor: isMine ? statusInfo.bg : "#ffffff",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-gray-900">
          {member.name}
          {isMine && (
            <span className="ml-2 text-sm font-normal text-gray-500">
              (kamu)
            </span>
          )}
        </h2>
        <span
          className="whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold"
          style={{ backgroundColor: statusInfo.bg, color: statusInfo.color }}
        >
          {statusInfo.label}
        </span>
      </div>

      {isMine ? (
        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {STATUS_OPTIONS.map((opt) => {
              const active = editStatus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setEditStatus(opt.value)}
                  className="rounded-xl border-2 px-3 py-3 text-base font-semibold transition"
                  style={{
                    borderColor: opt.color,
                    backgroundColor: active ? opt.color : "#ffffff",
                    color: active ? "#ffffff" : opt.color,
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div>
            <label
              htmlFor={`task-${member.name}`}
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Tugas singkat
            </label>
            <input
              id={`task-${member.name}`}
              type="text"
              value={editTask}
              onChange={(e) => setEditTask(e.target.value.slice(0, MAX_TASK_LENGTH))}
              placeholder="Contoh: Desain banner klien X"
              className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-base focus:border-gray-500 focus:outline-none"
              maxLength={MAX_TASK_LENGTH}
            />
            <p className="mt-1 text-right text-xs text-gray-400">
              {editTask.length}/{MAX_TASK_LENGTH}
            </p>
          </div>

          <button
            type="button"
            disabled={!isDirty || saving}
            onClick={() => onSave(editStatus, editTask)}
            className="w-full rounded-xl px-4 py-3 text-lg font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
            style={{ backgroundColor: statusInfo.color }}
          >
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      ) : (
        <div className="mt-2">
          <p className="text-lg text-gray-800">
            {member.task || <span className="text-gray-400">Belum ada tugas diisi</span>}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {formatRelativeTime(member.updatedAt, now)}
          </p>
        </div>
      )}

      {isMine && (
        <p className="mt-2 text-sm text-gray-500">
          {formatRelativeTime(member.updatedAt, now)}
        </p>
      )}
    </div>
  );
}
