import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> { variant?: 'default' | 'secondary' | 'destructive' | 'outline'; }  

export default function Badge({ className, variant = 'default', ...props }:BadgeProps) {  
  const variants = { default:'bg-primary text-primary-foreground', secondary:'bg-secondary text-secondary-foreground', destructive:'bg-destructive text-white', outline:'border border-input text-foreground' };
  return <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors', variants[variant], className)} {...props} />;
}
