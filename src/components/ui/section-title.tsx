import { cn } from '@/lib/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({ title, subtitle, className, align = 'center' }: SectionTitleProps) {
  return (
    <div className={cn(
      'mb-12',
      align === 'center' ? 'text-center' : 'text-left',
      className
    )}>
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-secondary">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground font-sans max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={cn(
        'mt-4 h-1 w-16 bg-primary',
        align === 'center' ? 'mx-auto' : ''
      )} />
    </div>
  );
}
