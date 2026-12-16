import { cn } from '@/lib/utils';

export const APP_NAME = 'Centre de Gestion Médicale';

interface LogoProps {
  /** Taille du pictogramme */
  size?: 'sm' | 'md' | 'lg';
  /** Afficher le nom à côté du pictogramme */
  withName?: boolean;
  className?: string;
  nameClassName?: string;
}

const sizes = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
};

/** Logo du produit : même pictogramme que le favicon (public/logo.png), partout. */
export function Logo({ size = 'md', withName = true, className, nameClassName }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <img src="/logo.png" alt={withName ? '' : APP_NAME} className={cn(sizes[size], 'shrink-0 object-contain')} />
      {withName && (
        <span className={cn('text-xl font-bold leading-tight text-gradient', nameClassName)}>{APP_NAME}</span>
      )}
    </span>
  );
}
