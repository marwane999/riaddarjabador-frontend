import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Users, Maximize2, Bed } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import type { Room } from '@/types';

interface RoomCardProps {
  room: Room;
  locale: string;
}

export function RoomCard({ room, locale }: RoomCardProps) {
  const t = useTranslations('home.rooms');
  const prefix = locale === 'fr' ? '' : `/${locale}`;

  return (
    <div className="group bg-white border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={room.images[0] || 'https://riaddarjabador.com/images/riad_Jabadour.png'}
          alt={room.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {room.is_popular && (
          <Badge variant="scarce" className="absolute top-3 left-3">
            {t('popular')}
          </Badge>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl font-semibold text-secondary mb-2">
          <Link href={`${prefix}/chambres/${room.slug}`} className="hover:text-primary transition-colors">
            {room.name}
          </Link>
        </h3>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5" />{room.surface} m²</span>
          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{room.capacity} {t('capacity')}</span>
          <span className="flex items-center gap-1"><Bed className="h-3.5 w-3.5" />{(room.beds as string).substring(0, 12)}</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <span className="text-xs text-muted-foreground">{t('from')}</span>
            <p className="text-2xl font-bold text-accent">{formatPrice(room.price_low)}</p>
            <span className="text-xs text-muted-foreground">/{t('night')}</span>
          </div>
          <Button variant="primary" size="sm" asChild>
            <Link href={`${prefix}/reservation?room=${room.slug}`}>{t('book')}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
