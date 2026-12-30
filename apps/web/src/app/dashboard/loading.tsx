export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-white px-6 py-10 text-[#0A0A0A]">
      <div className="mx-auto max-w-5xl animate-pulse space-y-6">
        <div className="h-10 w-48 rounded-xl bg-[var(--bg-elevated)]" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="h-28 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]" />
          <div className="h-28 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]" />
          <div className="h-28 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]" />
        </div>
      </div>
    </div>
  );
}
