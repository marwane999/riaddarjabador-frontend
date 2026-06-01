'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SectionTitle } from '@/components/ui/section-title';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { SITE_CONFIG } from '@/lib/constants';
import { toast } from 'sonner';

export default function ContactPage() {
  const t = useTranslations('contact');
  const pathname = usePathname();
  const locale = pathname.split('/')[1];
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const breadcrumbs = [
    { label: 'Accueil', href: `/${locale}` },
    { label: t('hero.title') },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Failed');
      toast.success(t('form_success'));
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      toast.error(t('form_error'));
    } finally {
      setLoading(false);
    }
  };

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
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <SectionTitle title={t('form_title')} align="left" />
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">{t('form_name')}</Label>
                  <Input id="name" value={formData.name} onChange={e => setFormData(p => ({...p, name: e.target.value}))} required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">{t('form_email')}</Label>
                    <Input id="email" type="email" value={formData.email} onChange={e => setFormData(p => ({...p, email: e.target.value}))} required />
                  </div>
                  <div>
                    <Label htmlFor="phone">{t('form_phone')}</Label>
                    <Input id="phone" type="tel" value={formData.phone} onChange={e => setFormData(p => ({...p, phone: e.target.value}))} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">{t('form_subject')}</Label>
                  <Input id="subject" value={formData.subject} onChange={e => setFormData(p => ({...p, subject: e.target.value}))} />
                </div>
                <div>
                  <Label htmlFor="message">{t('form_message')}</Label>
                  <Textarea id="message" value={formData.message} onChange={e => setFormData(p => ({...p, message: e.target.value}))} required />
                </div>
                <Button type="submit" variant="primary" size="lg" disabled={loading} className="w-full sm:w-auto">
                  {loading ? '...' : <><Send className="h-4 w-4 mr-2" />{t('form_submit')}</>}
                </Button>
              </form>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-white border border-border p-8 space-y-6 mb-8">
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
                  <p className="font-semibold text-secondary">{t('hours')}</p>
                </div>
              </div>

              <div className="h-[300px] overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.5!2d-6.827583!3d34.041381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAyJzI5LjAiTiA2wrA0OSczOS4zIlc!5e0!3m2!1sfr!2sma!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Riad Dar Jabador Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
