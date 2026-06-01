import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Riad Dar Jabador</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {t('tagline')}
            </p>
            <div className="flex space-x-4">
              <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors" aria-label="Facebook">Facebook</a>
              <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-primary transition-colors" aria-label="Instagram">Instagram</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('quick_links')}</h4>
            <ul className="space-y-3">
              {[
                { href: '', label: 'nav.home' },
                { href: '/a-propos', label: 'nav.about' },
                { href: '/chambres', label: 'nav.rooms' },
                { href: '/services', label: 'nav.services' },
                { href: '/tarifs', label: 'nav.pricing' },
                { href: '/galerie', label: 'nav.gallery' },
                { href: '/contact', label: 'nav.contact' },
                { href: '/reservation', label: 'nav.book' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 hover:text-primary transition-colors text-sm">
                    {t(`quick_links`, {}) || item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('our_rooms')}</h4>
            <ul className="space-y-3">
              {['chambre-warda', 'chambre-yassmine', 'suite-zafran', 'suite-sawsan', 'patio-ryhana', 'patio-azir', 'terrace', 'restaurant'].map((slug) => (
                <li key={slug}>
                  <Link href={`/chambres/${slug}`} className="text-white/70 hover:text-primary transition-colors text-sm">
                    {slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">{SITE_CONFIG.address.street}, {SITE_CONFIG.address.city} {SITE_CONFIG.address.postalCode}, MAROC</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/70 text-sm">{SITE_CONFIG.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/70 text-sm">{SITE_CONFIG.email}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/70 text-sm">24h/24</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-white/50 text-sm">
          © {new Date().getFullYear()} {t('copyright')}
        </div>
      </div>
    </footer>
  );
}
