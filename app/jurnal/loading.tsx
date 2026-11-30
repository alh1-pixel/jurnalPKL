export default function MemuatJurnalMurid() {
  return (
    <section aria-busy="true" aria-label="Memuat jurnal" className="space-y-8">
      <span className="sr-only">Memuat jurnal...</span>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
          <div className="h-9 w-48 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-slate-200" />
        </div>
        <div className="ml-auto flex flex-col items-end gap-3">
          <div className="h-10 w-24 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-12 w-36 animate-pulse rounded-lg bg-slate-200" />
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            className="h-24 animate-pulse rounded-xl bg-slate-200"
            key={index}
          />
        ))}
      </div>

      <section>
        <div className="mb-4 h-7 w-40 animate-pulse rounded bg-slate-200" />
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              className="h-48 animate-pulse rounded-xl bg-slate-200"
              key={index}
            />
          ))}
        </div>
      </section>
    </section>
  );
}
