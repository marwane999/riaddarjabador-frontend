'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SectionTitle } from '@/components/ui/section-title';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { TestimonialCard } from '@/components/shared/testimonial-card';
import { REVIEWS } from '@/lib/constants';

export default function AboutPage() {
  const t = useTranslations('about');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];

  const breadcrumbs = [
    { label: 'Accueil', href: `/${locale}` },
    { label: 'À Propos' },
  ];

  const team = [
    { name: t('owner_name'), role: t('owner_role'), desc: t('owner_desc'), image: 'https://riaddarjabador.com/images/riad_Jabadour.png' },
    { name: t('manager_name'), role: t('manager_role'), desc: t('manager_desc'), image: 'https://riaddarjabador.com/images/riad_Jabadour.png' },
    { name: t('chef_name'), role: t('chef_role'), desc: t('chef_desc'), image: 'https://riaddarjabador.com/images/riad_Jabadour.png' },
  ];

  return (
    <>
      <section className="relative pt-24 pb-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} className="text-white/60 mb-4" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">{t('hero.title')}</h1>
            <p className="text-xl text-white/70">{t('hero.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <SectionTitle title={t('history')} align="left" />
              <p className="text-muted-foreground leading-relaxed">
                La ville de Salé, fondée par la tribu zénète des Ifrenides au Xe siècle, fut proclamée capitale.
                Favorables au sunnisme, les Ifrenides guerroyèrent auprès des Meghraoua contre les Berghouata.
                Sous leur règne s'installèrent à Salé de nombreuses familles andalouses, comme les Beni Khayoun
                et les Beni Achara. Selon Ibn Khaldoun, les Beni Achara ont construit leur palais dans la médina,
                palais qui servit ensuite de résidence au sultan almohade Abdel Moumin.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative aspect-[4/3] overflow-hidden">
              <Image src="https://riaddarjabador.com/images/riad_Jabadour.png" alt="Riad Dar Jabador" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t('team')} />
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-center bg-cream p-6 border border-border">
                <div className="relative w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full border-2 border-primary">
                  <Image src={member.image} alt={member.name} fill className="object-cover" sizes="96px" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-secondary">{member.name}</h3>
                <p className="text-accent text-sm font-medium mb-2">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title={t('vision')} className="text-white" />
          <p className="text-lg text-white/80 leading-relaxed mb-8">{t('vision_text')}</p>
          <Button variant="primary" size="lg" asChild>
            <Link href={`/${locale}/reservation`}>{t('cta')}</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Témoignages" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review) => (
              <TestimonialCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
