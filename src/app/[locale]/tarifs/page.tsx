'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { formatPrice } from '@/lib/utils';
import { ROOMS } from '@/lib/constants';

export default function PricingPage() {
  const t = useTranslations('pricing');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  const breadcrumbs = [
    { label: 'Accueil', href: `/${locale}` },
    { label: t('hero.title') },
  ];

  const notes = ['breakfast', 'payment', 'cancel', 'guarantee', 'offer'];

  return (
    <>
      <section className="relative pt-24 pb-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} className="text-white/60 mb-4" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold">{t('hero.title')}</h1>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto">
            <table className="w-full bg-white border border-border">
              <thead className="bg-secondary text-white">
                <tr>
                  <th className="text-left p-4 font-semibold">{t('table_header_room')}</th>
                  <th className="p-4 font-semibold">{t('table_header_low')}</th>
                  <th className="p-4 font-semibold">{t('table_header_high')}</th>
                  <th className="p-4 font-semibold">{t('table_header_capacity')}</th>
                </tr>
              </thead>
              <tbody>
                {ROOMS.map((room, i) => (
                  <tr key={room.id} className={i % 2 === 0 ? 'bg-cream' : 'bg-white'}>
                    <td className="p-4 font-medium text-secondary">{room.name}</td>
                    <td className="p-4 text-center text-accent font-bold">{formatPrice(room.price_low)}</td>
                    <td className="p-4 text-center text-accent font-bold">{formatPrice(room.price_high)}</td>
                    <td className="p-4 text-center text-muted-foreground">{room.capacity} pers.</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 bg-white border border-border p-8">
            <h3 className="font-serif text-2xl font-semibold text-secondary mb-6">Notes importantes</h3>
            <ul className="space-y-3">
              {notes.map((note) => (
                <li key={note} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{t(note)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button variant="primary" size="lg" asChild>
                <Link href={`/${locale}/reservation`}>{t('cta')}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
