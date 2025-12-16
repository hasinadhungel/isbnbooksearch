export default function LoadingSkeleton() {
  return (
    <div className="w-full max-w-3xl mx-auto bg-[var(--bg-secondary)] rounded-lg border border-[var(--border)] p-6">
      <p className="text-center mt-4 text-[var(--text-muted)]">Loading...</p>
    </div>
  );
}
