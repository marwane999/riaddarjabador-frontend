'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Users, Maximize2, Bed, Wifi, Snowflake, Baby } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { formatPrice } from '@/lib/utils';
import { ROOMS } from '@/lib/constants';

export default function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const t = useTranslations('rooms');

  const room = ROOMS.find(r => r.slug === slug);

  if (!room) {
    return (
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="font-serif text-3xl font-bold text-secondary">{t('not_found')}</h1>
        </div>
      </section>
    );
  }

  const breadcrumbs = [
    { label: 'Accueil', href: `/${locale}` },
    { label: t('hero.title'), href: `/${locale}/chambres` },
    { label: room.name },
  ];

  return (
    <>
      <section className="relative pt-24 pb-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} className="text-white/60 mb-4" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{room.name}</h1>
            {room.is_popular && <Badge variant="scarce">{t('popular')}</Badge>}
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative aspect-[4/3] overflow-hidden">
              <Image src={room.images[0] || 'https://riaddarjabador.com/images/riad_Jabadour.png'} alt={room.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-muted-foreground leading-relaxed mb-6">{room.description}</p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3 bg-white border border-border">
                  <Maximize2 className="h-5 w-5 text-primary" />
                  <div><p className="text-xs text-muted-foreground">{t('surface')}</p><p className="font-semibold text-secondary">{room.surface} m²</p></div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white border border-border">
                  <Users className="h-5 w-5 text-primary" />
                  <div><p className="text-xs text-muted-foreground">{t('capacity')}</p><p className="font-semibold text-secondary">{room.capacity} {t('capacity')}</p></div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white border border-border">
                  <Bed className="h-5 w-5 text-primary" />
                  <div><p className="text-xs text-muted-foreground">{t('beds')}</p><p className="font-semibold text-secondary">{room.beds}</p></div>
                </div>
                {room.has_baby_bed && (
                  <div className="flex items-center gap-3 p-3 bg-white border border-border">
                    <Baby className="h-5 w-5 text-primary" />
                    <div><p className="text-xs text-muted-foreground">{t('amenities')}</p><p className="font-semibold text-secondary">Lit bébé</p></div>
                  </div>
                )}
              </div>
              <div className="mb-6">
                <h3 className="font-semibold text-secondary mb-3">{t('amenities')}</h3>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((a) => (
                    <span key={a} className="text-xs bg-white border border-border px-3 py-1.5 text-muted-foreground">{a}</span>
                  ))}
                </div>
              </div>
              <div className="bg-white border border-border p-6">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <span className="text-xs text-muted-foreground">{t('from')}</span>
                    <p className="text-3xl font-bold text-accent">{formatPrice(room.price_low)}</p>
                    <span className="text-xs text-muted-foreground">/{t('night')}</span>
                  </div>
                </div>
                <Button variant="primary" size="lg" className="w-full" asChild>
                  <Link href={`/${locale}/reservation?room=${room.slug}`}>{t('book')}</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
