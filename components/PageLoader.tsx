export default function PageLoader() {
  return (
    <div className="flex flex-1 items-center justify-center bg-slate-50 py-32" role="status" aria-label="Loading">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-amber-600" />
    </div>
  );
}
