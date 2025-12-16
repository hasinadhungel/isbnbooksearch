interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorDisplay({ message, onRetry }: ErrorDisplayProps) {
  return (
    <div className="w-full max-w-md mx-auto bg-[var(--bg-secondary)] rounded-lg border border-[var(--border)] p-6 text-center border-red-500">
      <p className="text-red-500">No search result found</p>
    </div>
  );
}
