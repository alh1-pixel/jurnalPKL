"use client";

import { useEffect } from "react";

export default function ErrorAdmin({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Gagal memuat panel admin:", error);
  }, [error]);

  return (
    <section
      aria-labelledby="judul-error-admin"
      className="rounded-xl border border-red-200 bg-white p-8 text-center"
      role="alert"
    >
      <h1 className="text-xl font-semibold text-slate-800" id="judul-error-admin">
        Panel admin gagal dimuat
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Data panel tidak dapat diambil dari server. Periksa koneksi lalu coba
        lagi.
      </p>
      <button
        className="mt-5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        onClick={() => retry()}
        type="button"
      >
        Coba lagi
      </button>
    </section>
  );
}
