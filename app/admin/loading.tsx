export default function MemuatPanelAdmin() {
  return (
    <section aria-busy="true" aria-label="Memuat panel admin" className="space-y-8">
      <span className="sr-only">Memuat panel admin...</span>

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
          <div className="h-9 w-52 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-slate-200" />
        </div>
        <div className="flex gap-3">
          <div className="h-10 w-32 animate-pulse rounded-lg bg-slate-200" />
          <div className="h-10 w-20 animate-pulse rounded-lg bg-slate-200" />
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }, (_, index) => (
          <div
            className="h-24 animate-pulse rounded-xl bg-slate-200"
            key={index}
          />
        ))}
      </div>

      <section className="space-y-4">
        <div className="h-7 w-40 animate-pulse rounded bg-slate-200" />
        <div
          aria-hidden="true"
          className="h-72 w-full animate-pulse rounded-xl bg-slate-200"
        />
      </section>

      <section className="space-y-4">
        <div className="h-7 w-36 animate-pulse rounded bg-slate-200" />
        {Array.from({ length: 3 }, (_, index) => (
          <div
            className="h-44 animate-pulse rounded-xl bg-slate-200"
            key={index}
          />
        ))}
      </section>
    </section>
  );
}
