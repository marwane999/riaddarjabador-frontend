'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SectionTitle } from '@/components/ui/section-title';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { GALLERY_IMAGES } from '@/lib/constants';

const categories = ['all', 'rooms', 'patio', 'terrace', 'restaurant', 'details'] as const;

export default function GalleryPage() {
  const t = useTranslations('gallery');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);

  const breadcrumbs = [
    { label: 'Accueil', href: `/${locale}` },
    { label: t('hero.title') },
  ];

  const filtered = activeCategory === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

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
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-white text-secondary border border-border hover:border-primary'
                }`}
              >
                {t(`filter_${cat}`)}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground">{t('no_images')}</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((img) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative aspect-square overflow-hidden cursor-pointer group"
                  onClick={() => setLightboxImage(img.id)}
                >
                  <Image
                    src={img.url}
                    alt={img.caption}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end p-4">
                    <p className="text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {locale === 'fr' ? img.caption : img.caption_en || img.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-4 right-4 text-white z-10" onClick={() => setLightboxImage(null)}>
            <X className="h-8 w-8" />
          </button>
          <div className="relative w-full max-w-5xl aspect-video mx-4">
            {(() => {
              const img = GALLERY_IMAGES.find(i => i.id === lightboxImage);
              return img ? (
                <Image src={img.url} alt={img.caption} fill className="object-contain" sizes="100vw" />
              ) : null;
            })()}
          </div>
        </div>
      )}
    </>
  );
}
