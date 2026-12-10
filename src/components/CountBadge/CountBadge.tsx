import './CountBadge.css';

export interface CountBadgeProps {
  /** The number to show. Nothing is shown at zero. */
  count: number;
  /** What is being counted, read aloud after the number, such as "new notifications". */
  label: string;
  /** Larger numbers are shown as this number with a plus. */
  max?: number;
  className?: string;
}

export function CountBadge({ count, label, max = 9, className }: CountBadgeProps) {
  if (count <= 0) return null;
  return (
    <span className={['acorn-count', className].filter(Boolean).join(' ')}>
      <span aria-hidden="true">{count > max ? `${max}+` : count}</span>
      <span className="acorn-count__hidden">{count} {label}</span>
    </span>
  );
}
