'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
import { RoomCard } from '@/components/shared/room-card';
import { ROOMS } from '@/lib/constants';

export function RoomsShowcase() {
  const t = useTranslations('home.rooms');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const featuredRooms = ROOMS.filter(r => r.is_popular || r.id <= 3);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t('title')} subtitle={t('subtitle')} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredRooms.map((room) => (
            <RoomCard key={room.id} room={room} locale={locale} />
          ))}
        </motion.div>
        <div className="text-center mt-12">
          <Button variant="secondary" size="lg" asChild>
            <Link href={`/${locale}/chambres`}>{t('cta')} →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
