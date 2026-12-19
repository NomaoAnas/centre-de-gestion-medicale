import { cn } from '@/lib/utils';
import { zoneBg, zoneOf, type ZoneKey } from '@/lib/zones';

/** Pastille carrée d'une zone, avec sa lettre, comme sur un panneau. */
export function ZoneMark({ zone, size = 'md', className }: { zone: ZoneKey; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const z = zoneOf(zone);
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[3px] font-bold leading-none text-white dark:text-ink',
        zoneBg[zone],
        size === 'sm' && 'h-5 w-5 text-[11px]',
        size === 'md' && 'h-7 w-7 text-sm',
        size === 'lg' && 'h-11 w-11 text-xl',
        className,
      )}
    >
      {z.letter}
    </span>
  );
}
