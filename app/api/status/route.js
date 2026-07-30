import { getRedis, STATUS_KEY } from "@/lib/redis";
import { TEAM_MEMBERS } from "@/config/team-members";
import { STATUS_OPTIONS, DEFAULT_STATUS_VALUE, MAX_TASK_LENGTH } from "@/lib/status";

export const dynamic = "force-dynamic";

const VALID_STATUS_VALUES = STATUS_OPTIONS.map((s) => s.value);

// GET: kembalikan status semua anggota tim, sesuai urutan di config/team-members.js
export async function GET() {
  try {
    const redis = getRedis();
    const stored = (await redis.hgetall(STATUS_KEY)) || {};

    const members = TEAM_MEMBERS.map((name) => {
      const entry = stored[name];
      return {
        name,
        status: entry?.status || DEFAULT_STATUS_VALUE,
        task: entry?.task || "",
        updatedAt: entry?.updatedAt || null,
      };
    });

    return Response.json({ members });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}

// POST: update status milik satu orang. Body: { name, status, task }
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Data tidak valid." }, { status: 400 });
  }

  const { name, status, task } = body || {};

  if (!TEAM_MEMBERS.includes(name)) {
    return Response.json({ error: "Nama tidak dikenali." }, { status: 400 });
  }
  if (!VALID_STATUS_VALUES.includes(status)) {
    return Response.json({ error: "Status tidak valid." }, { status: 400 });
  }
  const cleanTask = String(task || "").trim().slice(0, MAX_TASK_LENGTH);

  const entry = {
    status,
    task: cleanTask,
    updatedAt: Date.now(),
  };

  try {
    const redis = getRedis();
    await redis.hset(STATUS_KEY, { [name]: entry });
    return Response.json({ name, ...entry });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
