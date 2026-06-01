'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
import { ServiceCard } from '@/components/shared/service-card';
import { SERVICES } from '@/lib/constants';

export function ServicesGrid() {
  const t = useTranslations('home.services');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const mainServices = SERVICES.slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t('title')} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {mainServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
        <div className="text-center mt-12">
          <Button variant="secondary" size="lg" asChild>
            <Link href={`/${locale}/services`}>{t('cta')} →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
