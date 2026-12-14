import { cn } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'outline';
export type ButtonSize = 'sm' | 'lg';

const base =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-white hover:bg-accent-hover',
  outline: 'border border-line-strong text-fg-primary hover:border-line-hover hover:bg-surface',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-btn-sm',
  lg: 'h-12 px-7 text-sm',
};

export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'sm',
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className);
}
