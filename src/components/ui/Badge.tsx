import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'muted';
}

const variantClasses = {
  default: 'bg-violet-100 text-violet-600',
  success: 'bg-teal-100 text-teal-600',
  warning: 'bg-amber-100 text-amber-700',
  muted: 'bg-ink/5 text-slate',
};

export function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${variantClasses[variant]}`}>
      {children}
    </span>
  );
}
