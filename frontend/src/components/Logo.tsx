import { cn } from '@/lib/utils';

export const APP_NAME = 'Centre de Gestion Médicale';

/** Croix formée de cinq carrés, un par zone du centre. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" className={cn('h-8 w-8 shrink-0', className)} aria-hidden>
      <rect x="10.5" y="0.5" width="9" height="9" rx="1.2" fill="hsl(var(--zone-a))" />
      <rect x="0.5" y="10.5" width="9" height="9" rx="1.2" fill="hsl(var(--zone-b))" />
      <rect x="10.5" y="10.5" width="9" height="9" rx="1.2" fill="hsl(var(--zone-e))" />
      <rect x="20.5" y="10.5" width="9" height="9" rx="1.2" fill="hsl(var(--zone-c))" />
      <rect x="10.5" y="20.5" width="9" height="9" rx="1.2" fill="hsl(var(--zone-d))" />
    </svg>
  );
}

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  withName?: boolean;
  className?: string;
  nameClassName?: string;
}

export function Logo({ size = 'md', withName = true, className, nameClassName }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className={cn(size === 'sm' && 'h-6 w-6', size === 'lg' && 'h-11 w-11')} />
      {withName && (
        <span className={cn('text-[15px] font-bold leading-[1.1] tracking-[-0.01em]', nameClassName)}>
          Centre de Gestion
          <br />
          Médicale
        </span>
      )}
    </span>
  );
}
