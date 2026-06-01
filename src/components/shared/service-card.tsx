import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="flex items-start gap-4 p-4 bg-white/80 border border-border/50 hover:bg-white hover:shadow-md transition-all duration-300">
      <span className="text-3xl shrink-0">{service.icon}</span>
      <div>
        <h4 className="font-serif text-lg font-semibold text-secondary">{service.name}</h4>
        <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
        {service.price && (
          <span className="inline-block mt-2 text-xs font-semibold text-accent bg-accent/10 px-2 py-1">
            {service.price}
          </span>
        )}
      </div>
    </div>
  );
}
