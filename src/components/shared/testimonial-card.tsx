import { Star } from 'lucide-react';
import type { Review } from '@/types';

interface TestimonialCardProps {
  review: Review;
}

export function TestimonialCard({ review }: TestimonialCardProps) {
  return (
    <div className="bg-white p-6 border border-border">
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
        ))}
      </div>
      <p className="text-lg font-serif italic text-secondary mb-4">"{review.text}"</p>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{review.country_flag}</span>
        <div>
          <p className="text-sm font-semibold text-secondary">{review.name}</p>
          <p className="text-xs text-muted-foreground">{review.country}</p>
        </div>
      </div>
    </div>
  );
}
