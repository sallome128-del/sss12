import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
export function Badge({ children, className, variant = 'default' }: { children: ReactNode; className?: string; variant?: 'default' | 'accent' }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
      variant === 'accent' ? 'bg-accent/20 text-accent border border-accent/30' : 'bg-white/5 text-text2 border border-white/5',
      className
    )}>
      {children}
    </span>
  );
}