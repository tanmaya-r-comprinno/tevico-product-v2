/** Placeholder block for low-fidelity layouts. */
export function Box({
  label,
  className = "",
  children,
}: {
  label?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`rounded-lg border border-dashed border-line bg-fill p-4 ${className}`}>
      {label && <p className="text-xs font-medium uppercase tracking-wide text-muted">{label}</p>}
      {children}
    </div>
  );
}
