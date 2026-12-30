// Panduan yang tampil saat aplikasi belum bisa memakai database.
// Isinya mengikuti bagian Setup di README.md.

const GUIDES = {
  DB_NOT_CONFIGURED: {
    title: "Database belum terhubung",
    intro:
      "Aplikasi sudah berjalan, tinggal dihubungkan ke database di Vercel. Kamu tidak perlu menyalin URL atau token apa pun.",
    steps: [
      <>
        Buka <VercelLink />, masuk ke <b>Storage</b>, lalu pilih database Upstash
        kamu. Belum punya?{" "}
        <ExternalLink href="https://vercel.com/marketplace/upstash">
          Buat di sini
        </ExternalLink>
        .
      </>,
      <>
        Buka <b>Projects</b>. Kalau project aplikasi ini belum ada di daftar, klik{" "}
        <b>Connect Project</b> dan pilih project ini. Centang <b>Production</b>{" "}
        dan <b>Preview</b>, dan biarkan <b>Connection Name</b> kosong.
      </>,
      <>
        Buka project ini, lalu <b>Deployments</b>. Di deployment teratas, klik{" "}
        <b>⋯</b> lalu <b>Redeploy</b>. Langkah ini wajib, juga kalau database
        sudah terhubung sebelumnya.
      </>,
      <>
        Tunggu sampai statusnya <b>Ready</b>, lalu klik <b>Coba lagi</b> di bawah.
      </>,
    ],
  },
  DB_CONNECTION_FAILED: {
    title: "Database tidak bisa dihubungi",
    intro:
      "Pengaturan database sudah ada, tetapi database menolak atau tidak menjawab.",
    steps: [
      <>
        Tunggu satu menit, lalu klik <b>Coba lagi</b>. Gangguan sesaat biasanya
        hilang sendiri.
      </>,
      <>
        Kalau masih sama, buka <VercelLink />, masuk ke <b>Storage</b>, dan cek
        apakah database kamu masih ada. Upstash menghapus database gratis yang
        tidak dipakai sekitar 30 hari.
      </>,
      <>
        Kalau sudah tidak ada,{" "}
        <ExternalLink href="https://vercel.com/marketplace/upstash">
          buat database baru
        </ExternalLink>
        . Buka <b>Projects</b>, klik <b>Connect Project</b>, dan pilih project
        ini. Centang <b>Production</b> dan <b>Preview</b>, dan biarkan{" "}
        <b>Connection Name</b> kosong.
      </>,
      <>
        Buka project ini, lalu <b>Deployments</b>. Klik <b>⋯</b> di deployment
        teratas dan pilih <b>Redeploy</b>. Setelah statusnya <b>Ready</b>, klik{" "}
        <b>Coba lagi</b>.
      </>,
    ],
  },
};

export default function DatabaseGuide({ code, onRetry }) {
  const guide = GUIDES[code] || GUIDES.DB_CONNECTION_FAILED;

  return (
    <div className="mx-auto w-full max-w-md px-6 py-10">
      <h1 className="mb-2 text-2xl font-extrabold text-gray-900">
        {guide.title}
      </h1>
      <p className="mb-6 text-gray-600">{guide.intro}</p>

      <ol className="list-decimal space-y-4 pl-6 text-gray-900 marker:font-bold">
        {guide.steps.map((step, i) => (
          <li key={i} className="pl-1">
            {step}
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={onRetry}
        className="mt-8 w-full rounded-xl bg-blue-700 px-4 py-4 text-lg font-bold text-white active:bg-blue-800"
      >
        Coba lagi
      </button>
      <p className="mt-4 text-sm text-gray-500">
        Jangan kirim token database lewat chat. Kode: {code}
      </p>
    </div>
  );
}

function VercelLink() {
  return (
    <ExternalLink href="https://vercel.com/dashboard">dashboard Vercel</ExternalLink>
  );
}

function ExternalLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-blue-700 underline"
    >
      {children}
    </a>
  );
}
