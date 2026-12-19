import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function PageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-[26px] leading-tight">{title}</h1>
        {description && <p className="mt-1 text-[15px] text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export interface StatItem {
  label: string;
  value: ReactNode;
  /** Ligne de contexte sous la valeur. */
  hint?: ReactNode;
  tone?: 'default' | 'warn' | 'bad' | 'ok';
}

const toneText = { default: '', warn: 'text-warn', bad: 'text-destructive', ok: 'text-ok' };

/** Indicateurs en bande continue, séparés par des filets. */
export function StatStrip({ items, className }: { items: StatItem[]; className?: string }) {
  return (
    <dl
      className={cn(
        'grid overflow-hidden rounded-lg border bg-card',
        items.length >= 4 ? 'grid-cols-2 lg:grid-cols-4' : items.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2',
        items.length === 5 && 'lg:grid-cols-5',
        items.length === 6 && 'sm:grid-cols-3 lg:grid-cols-6',
        className,
      )}
    >
      {items.map((s) => (
        <div key={s.label} className="-ml-px -mt-px border-l border-t px-5 py-4">
          <dt className="text-[13px] text-muted-foreground">{s.label}</dt>
          <dd className={cn('mt-1 whitespace-nowrap text-[26px] font-bold leading-tight tabular', toneText[s.tone ?? 'default'])}>{s.value}</dd>
          {s.hint && <dd className="mt-0.5 text-[13px] text-muted-foreground">{s.hint}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function Panel({ title, action, children, className }: { title: ReactNode; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-lg border bg-card', className)}>
      <header className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
        <h2 className="text-[15px] font-bold">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="px-5 py-10 text-center text-sm text-muted-foreground">{children}</p>;
}

export function Initials({ first, last, className }: { first?: string; last?: string; className?: string }) {
  return (
    <span className={cn('inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-[13px] font-bold text-foreground', className)}>
      {first?.[0]}
      {last?.[0]}
    </span>
  );
}
