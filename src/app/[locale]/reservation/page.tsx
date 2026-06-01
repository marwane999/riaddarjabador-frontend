'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { BookingForm } from '@/components/booking/booking-form';

export default function ReservationPage() {
  const t = useTranslations('reservation');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const searchParams = useSearchParams();
  const preselectedRoom = searchParams.get('room') || undefined;

  const breadcrumbs = [
    { label: 'Accueil', href: `/${locale}` },
    { label: t('title') },
  ];

  return (
    <>
      <section className="relative pt-24 pb-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} className="text-white/60 mb-4" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold">{t('title')}</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingForm preselectedRoom={preselectedRoom} />
        </div>
      </section>
    </>
  );
}
