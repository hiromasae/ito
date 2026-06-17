import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cadence' | 'overdue';
  className?: string;
}

export function Badge({ children, variant = 'cadence', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'relative inline-flex items-center text-xs font-medium rounded px-2.5 py-0.5 overflow-hidden',
        'before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/30 before:to-transparent before:pointer-events-none',
        variant === 'cadence' && 'bg-stone-200 text-stone-800',
        variant === 'overdue' && 'bg-urgent-light text-urgent',
        className,
      )}
    >
      {children}
    </span>
  );
}
