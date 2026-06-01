'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
import { SITE_CONFIG } from '@/lib/constants';

export function ContactMapSection() {
  const t = useTranslations('home.contact');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t('title')} />
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-secondary">{SITE_CONFIG.address.street}</p>
                <p className="text-muted-foreground text-sm">{SITE_CONFIG.address.city}, {SITE_CONFIG.address.postalCode}, MAROC</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary shrink-0" />
              <div>
                <p className="font-semibold text-secondary">{SITE_CONFIG.phone}</p>
                <p className="text-muted-foreground text-sm">{SITE_CONFIG.mobile}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary shrink-0" />
              <p className="font-semibold text-secondary">{SITE_CONFIG.email}</p>
            </div>
            <div className="flex items-center gap-4">
              <Clock className="h-6 w-6 text-primary shrink-0" />
              <p className="font-semibold text-secondary">24h/24 — 7j/7</p>
            </div>
            <div className="flex gap-4 pt-4">
              <Button variant="primary" size="lg" asChild>
                <Link href={`/${locale}/reservation`}>{t('book')}</Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href={`/${locale}/contact`}>{t('contact_us')}</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[400px] overflow-hidden"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.5!2d-6.827583!3d34.041381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAyJzI5LjAiTiA2wrA0OSczOS4zIlc!5e0!3m2!1sfr!2sma!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Riad Dar Jabador Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
