import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { Toaster } from 'sonner';
import '../globals.css';

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export const metadata: Metadata = {
  title: {
    template: '%s | Riad Dar Jabador',
    default: 'Riad Dar Jabador | Palais Authentique à Salé Médina — Rabat-Salé Maroc',
  },
  description: 'Découvrez Riad Dar Jabador, un palais authentique de 300 ans au cœur de la médina de Salé. Chambres traditionnelles, cuisine marocaine, accueil familial.',
  keywords: ['Riad Salé', 'Riad Rabat-Salé', 'Palais authentique Maroc', 'Médina Salé hébergement', 'Riad traditionnel marocain'],
  authors: [{ name: 'Riad Dar Jabador' }],
  openGraph: {
    title: 'Riad Dar Jabador | Palais Authentique à Salé',
    description: 'Un palais de 300 ans dans la médina historique de Rabat-Salé.',
    url: 'https://riaddarjabador.com',
    siteName: 'Riad Dar Jabador',
    locale: 'fr_FR',
    type: 'website',
  },
};

export default async function LocaleLayout({ children, params: { locale } }: Props) {
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="alternate" hrefLang="fr" href="https://riaddarjabador.com/fr" />
        <link rel="alternate" hrefLang="en" href="https://riaddarjabador.com/en" />
        <link rel="alternate" hrefLang="x-default" href="https://riaddarjabador.com/fr" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LodgingBusiness',
              name: 'Riad Dar Jabador',
              description: 'Petit palais authentique situé dans la médina historique de Rabat-Salé au Maroc, construit il y a 3 siècles.',
              url: 'https://riaddarjabador.com',
              telephone: '+212537844207',
              email: 'directeur@riaddarjabador.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '21 rue Moul Goumri',
                addressLocality: 'Salé',
                addressRegion: 'Rabat-Salé-Kénitra',
                postalCode: '11000',
                addressCountry: 'MA',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                bestRating: '5',
                reviewCount: '50+',
              },
              priceRange: '600-1500 MAD',
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <Toaster position="top-right" richColors />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
