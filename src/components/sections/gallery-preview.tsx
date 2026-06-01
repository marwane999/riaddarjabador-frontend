'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
import { GALLERY_IMAGES } from '@/lib/constants';

export function GalleryPreview() {
  const t = useTranslations('home.gallery');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const previewImages = GALLERY_IMAGES.slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t('title')} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4 mb-12"
        >
          {previewImages.map((img) => (
            <div key={img.id} className="relative aspect-square overflow-hidden group cursor-pointer">
              <Image
                src={img.url}
                alt={img.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </motion.div>
        <div className="text-center">
          <Button variant="secondary" size="lg" asChild>
            <Link href={`/${locale}/galerie`}>{t('cta')} →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
