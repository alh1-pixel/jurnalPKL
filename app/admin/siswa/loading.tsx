export default function MemuatKelolaSiswa() {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat data siswa"
      className="space-y-8"
    >
      <span className="sr-only">Memuat data siswa...</span>

      <header className="space-y-3">
        <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
        <div className="h-9 w-56 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-slate-200" />
      </header>

      <div
        aria-hidden="true"
        className="h-[390px] animate-pulse rounded-xl bg-slate-200 sm:h-[280px]"
      />

      <section>
        <div className="mb-4 h-7 w-48 animate-pulse rounded bg-slate-200" />
        <div
          aria-hidden="true"
          className="h-72 w-full animate-pulse rounded-xl bg-slate-200"
        />
      </section>
    </section>
  );
}
