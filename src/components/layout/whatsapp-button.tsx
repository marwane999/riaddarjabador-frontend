'use client';

import { useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export function WhatsAppButton() {
  const t = useTranslations('common');
  const message = encodeURIComponent('Bonjour ! Je souhaite réserver un séjour au Riad Dar Jabador.');
  const url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 shadow-lg hover:bg-[#20BD5C] transition-all hover:scale-105"
      aria-label={t('whatsapp')}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline text-sm font-medium">{t('whatsapp')}</span>
    </a>
  );
}
