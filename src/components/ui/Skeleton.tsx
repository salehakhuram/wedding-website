export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-brand-charcoal/80 rounded-xl border border-gray-800/50 ${className}`}
    />
  );
}
