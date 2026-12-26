export function CatalogGridSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 p-6">
      <div className="h-12 w-full animate-pulse rounded-[4px] bg-slate-200" />
      <div className="h-44 w-full animate-pulse rounded-[4px] bg-slate-200" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="h-72 animate-pulse rounded-[4px] border border-slate-200 bg-white p-4" />
        ))}
      </div>
    </div>
  );
}

export function BuilderWorkspaceSkeleton() {
  return (
    <div className="flex h-screen flex-col bg-slate-100">
      <div className="h-14 w-full animate-pulse bg-slate-900" />
      <div className="flex flex-1 gap-4 p-4">
        <div className="hidden w-72 animate-pulse rounded-[4px] border border-slate-300 bg-white lg:block" />
        <div className="flex-1 animate-pulse rounded-[4px] border border-slate-300 bg-white" />
        <div className="hidden w-80 animate-pulse rounded-[4px] border border-slate-300 bg-white lg:block" />
      </div>
    </div>
  );
}
