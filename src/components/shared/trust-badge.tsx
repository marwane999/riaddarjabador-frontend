import { cn } from '@/lib/utils';

interface TrustBadgeProps {
  icon: string;
  text: string;
  className?: string;
}

export function TrustBadge({ icon, text, className }: TrustBadgeProps) {
  return (
    <div className={cn('flex items-center gap-3 bg-amber-50/50 border border-amber-200/50 px-4 py-3', className)}>
      <span className="text-xl shrink-0">{icon}</span>
      <span className="text-sm font-medium text-secondary">{text}</span>
    </div>
  );
}
