'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/section-title';
import { TestimonialCard } from '@/components/shared/testimonial-card';
import { REVIEWS } from '@/lib/constants';

export function TestimonialsSection() {
  const t = useTranslations('home.testimonials');

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t('title')} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {REVIEWS.map((review) => (
            <TestimonialCard key={review.id} review={review} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
