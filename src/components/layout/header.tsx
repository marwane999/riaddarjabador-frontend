'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from '@/components/shared/language-switcher';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations('nav');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  const getLocalizedHref = (href: string) => `/${locale}${href === '/' ? '' : href}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <span className="font-serif text-xl lg:text-2xl font-bold text-secondary">
              Riad Dar Jabador
            </span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => {
              const href = getLocalizedHref(item.href);
              const isActive = pathname === href;
              return (
                <Link
                  key={item.href}
                  href={href}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-primary relative py-1',
                    isActive ? 'text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' : 'text-secondary/80'
                  )}
                >
                  {t(item.label.split('.').pop()!)}
                </Link>
              );
            })}
            <LanguageSwitcher />
            <Button variant="primary" size="sm" asChild>
              <Link href={`/${locale}/reservation`}>{t('book')}</Link>
            </Button>
          </nav>

          <div className="flex items-center lg:hidden space-x-4">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={t('book')}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-border">
          <div className="px-4 py-6 space-y-4 bg-white">
            {NAV_ITEMS.map((item) => {
              const href = getLocalizedHref(item.href);
              const isActive = pathname === href;
              return (
                <Link
                  key={item.href}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'block text-lg font-medium transition-colors',
                    isActive ? 'text-primary' : 'text-secondary/80'
                  )}
                >
                  {t(item.label.split('.').pop()!)}
                </Link>
              );
            })}
            <Button variant="primary" className="w-full" asChild>
              <Link href={`/${locale}/reservation`} onClick={() => setIsOpen(false)}>
                {t('book')}
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
