'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function DirectBookingSection() {
  const t = useTranslations('home.direct');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  const benefits = ['best_price', 'welcome', 'offer', 'cancel', 'secure'];

  return (
    <section className="py-20 lg:py-28 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-8">
              {t('title')}
            </h2>
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-white/80">{t(benefit)}</span>
                </li>
              ))}
            </ul>
            <Button variant="primary" size="lg" asChild>
              <Link href={`/${locale}/reservation`}>{t('cta')}</Link>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="text-center">
              <Shield className="h-24 w-24 text-primary mx-auto mb-6" />
              <div className="flex items-center justify-center gap-4">
                <span className="text-3xl font-bold text-white">Visa</span>
                <span className="text-white/40">|</span>
                <span className="text-3xl font-bold text-white">MC</span>
                <span className="text-white/40">|</span>
                <span className="text-lg font-semibold text-primary">Stripe</span>
              </div>
              <p className="text-white/60 text-sm mt-4">SSL 256-bit encryption</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
