export default function Loading() {
  return (
    <div className="min-h-[60vh] mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
      <div className="fixed top-0 left-0 right-0 z-[100] h-1 bg-surface-container-high overflow-hidden">
        <div className="h-full w-2/3 bg-gradient-to-r from-primary to-primary-container animate-pulse" />
      </div>
      <div className="max-w-3xl space-y-4">
        <div className="h-4 w-32 rounded-full bg-surface-container-high" />
        <div className="h-10 w-3/4 rounded-xl bg-surface-container-high" />
        <div className="h-5 w-full rounded-lg bg-surface-container-low" />
        <div className="h-5 w-5/6 rounded-lg bg-surface-container-low" />
      </div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-44 rounded-xl bg-surface-container-low" />
        <div className="h-44 rounded-xl bg-surface-container-low" />
        <div className="h-44 rounded-xl bg-surface-container-low" />
      </div>
    </div>
  );
}
