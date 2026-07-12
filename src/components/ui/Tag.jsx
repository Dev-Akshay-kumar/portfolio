export default function Tag({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-border bg-surface-2 text-muted ${className}`}
    >
      {children}
    </span>
  );
}
