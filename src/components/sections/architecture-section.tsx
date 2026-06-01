'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

export function ArchitectureSection() {
  const t = useTranslations('home.architecture');

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src="https://riaddarjabador.com/images/zellige.jpg"
              alt="Architecture traditionnelle"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-secondary mb-6">
              {t('title')}
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              {t('text')}
            </p>
            <p className="text-sm text-primary font-medium">
              {t('features')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
