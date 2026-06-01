'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split('/');
    segments[1] = newLocale;
    router.push(segments.join('/'));
  };

  return (
    <div className="flex items-center space-x-1">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <button
        onClick={() => switchLocale('fr')}
        className={`text-xs font-medium px-2 py-1 transition-colors ${locale === 'fr' ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'}`}
      >
        FR
      </button>
      <span className="text-muted-foreground">|</span>
      <button
        onClick={() => switchLocale('en')}
        className={`text-xs font-medium px-2 py-1 transition-colors ${locale === 'en' ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'}`}
      >
        EN
      </button>
    </div>
  );
}
