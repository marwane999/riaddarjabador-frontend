'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/ui/section-title';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { RoomCard } from '@/components/shared/room-card';
import { ROOMS } from '@/lib/constants';

export default function RoomsPage() {
  const t = useTranslations('rooms');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  const breadcrumbs = [
    { label: 'Accueil', href: `/${locale}` },
    { label: t('hero.title') },
  ];

  return (
    <>
      <section className="relative pt-24 pb-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} className="text-white/60 mb-4" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{t('hero.title')}</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12 text-lg leading-relaxed">
            {t('intro')}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS.map((room) => (
              <RoomCard key={room.id} room={room} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
