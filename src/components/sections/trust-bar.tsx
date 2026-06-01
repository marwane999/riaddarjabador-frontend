'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { TrustBadge } from '@/components/shared/trust-badge';

export function TrustBar() {
  const t = useTranslations('home.trust');

  const badges = [
    { icon: '🏆', key: 'expertise' },
    { icon: '🌍', key: 'history' },
    { icon: '🎓', key: 'diploma' },
    { icon: '📍', key: 'location' },
    { icon: '🔒', key: 'secure' },
    { icon: '💬', key: 'service' },
  ];

  return (
    <section className="bg-secondary/5 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {badges.map((badge) => (
            <TrustBadge
              key={badge.key}
              icon={badge.icon}
              text={t(badge.key)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
