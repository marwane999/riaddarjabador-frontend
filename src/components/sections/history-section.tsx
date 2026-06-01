'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function HistorySection() {
  const t = useTranslations('home.history');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-secondary mb-6">
              {t('title')}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
              {t('text')}
            </p>
            <Button variant="secondary" asChild>
              <Link href={`/${locale}/a-propos`}>{t('cta')} →</Link>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src="https://riaddarjabador.com/images/riad_Jabadour.png"
              alt="Riad Dar Jabador"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
