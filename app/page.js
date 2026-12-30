"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TEAM_MEMBERS } from "@/config/team-members";
import StatusCard from "@/components/StatusCard";
import DatabaseGuide from "@/components/DatabaseGuide";

const STORAGE_KEY = "papan-status-tim-nama";
const POLL_INTERVAL_MS = 5000;

async function requestMembers() {
  const res = await fetch("/api/status", { cache: "no-store" });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.error || "Gagal memuat data.");
    err.code = data.code;
    throw err;
  }
  return data.members;
}

export default function Page() {
  const [myName, setMyName] = useState(null);
  const [nameLoaded, setNameLoaded] = useState(false);
  const [members, setMembers] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const pollRef = useRef(null);

  // Ambil nama tersimpan di device ini (kalau ada).
  useEffect(() => {
    function loadSavedName() {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && TEAM_MEMBERS.includes(saved)) {
        setMyName(saved);
      }
      setNameLoaded(true);
    }
    loadSavedName();
  }, []);

  const fetchStatus = useCallback(async () => {
    try {
      setMembers(await requestMembers());
      setLoadError(null);
    } catch (err) {
      setLoadError({ code: err.code, message: err.message });
    }
  }, []);

  // Ambil data saat pertama kali dibuka, lalu poll berkala supaya
  // perubahan dari HP lain ikut muncul tanpa refresh manual.
  useEffect(() => {
    async function poll() {
      try {
        setMembers(await requestMembers());
        setLoadError(null);
      } catch (err) {
        setLoadError({ code: err.code, message: err.message });
      }
    }
    poll();
    pollRef.current = setInterval(poll, POLL_INTERVAL_MS);
    return () => clearInterval(pollRef.current);
  }, []);

  const handleChooseName = (name) => {
    window.localStorage.setItem(STORAGE_KEY, name);
    setMyName(name);
  };

  const handleChangeName = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setMyName(null);
  };

  const handleSave = async (status, task) => {
    setSaving(true);
    setSaveError(null);
    try {
      const res = await fetch("/api/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: myName, status, task }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan.");
      await fetchStatus();
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!nameLoaded) {
    return null;
  }

  // Belum ada data sama sekali karena database: tampilkan panduan, bukan papan
  // kosong. Kalau data sudah pernah tampil, gangguan sesaat cukup teks singkat.
  if (!members && loadError?.code) {
    return <DatabaseGuide code={loadError.code} onRetry={fetchStatus} />;
  }

  if (!myName) {
    return <NamePicker onChoose={handleChooseName} />;
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <header className="mb-5 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gray-900">
          Papan Status Tim
        </h1>
        <button
          type="button"
          onClick={fetchStatus}
          className="rounded-lg border-2 border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 active:bg-gray-100"
        >
          Perbarui
        </button>
      </header>

      <p className="mb-4 text-sm text-gray-500">
        Kamu masuk sebagai <span className="font-semibold">{myName}</span>.{" "}
        <button type="button" onClick={handleChangeName} className="underline">
          Bukan kamu? Ganti
        </button>
      </p>

      {saveError && (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {saveError}
        </p>
      )}

      {loadError && (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {loadError.message}
        </p>
      )}

      {!members ? (
        <p className="text-center text-gray-500">Memuat...</p>
      ) : (
        <div className="space-y-3">
          {members.map((member) => (
            <StatusCard
              key={member.name}
              member={member}
              isMine={member.name === myName}
              saving={saving}
              onSave={handleSave}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function NamePicker({ onChoose }) {
  const [selected, setSelected] = useState("");

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6 py-10">
      <h1 className="mb-2 text-center text-2xl font-extrabold text-gray-900">
        Papan Status Tim
      </h1>
      <p className="mb-6 text-center text-gray-600">Pilih nama kamu untuk mulai.</p>

      <div className="space-y-2">
        {TEAM_MEMBERS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setSelected(name)}
            className="w-full rounded-xl border-2 px-4 py-4 text-left text-lg font-semibold transition"
            style={
              selected === name
                ? { borderColor: "#1d4ed8", backgroundColor: "#dbeafe", color: "#1d4ed8" }
                : { borderColor: "#e5e7eb", color: "#111827" }
            }
          >
            {name}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={!selected}
        onClick={() => onChoose(selected)}
        className="mt-6 w-full rounded-xl bg-blue-700 px-4 py-4 text-lg font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
      >
        Lanjut
      </button>
    </div>
  );
}
