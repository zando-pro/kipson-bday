import { motion } from 'framer-motion';
import { HandHeart, Package, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { aboutImage } from '../data/products';
import SmartImage from './ui/SmartImage';

const ICONS = [HandHeart, Package, Truck];

export default function About() {
  const { t } = useStore();
  const points = t('about.points');

  return (
    <section id="about" className="overflow-hidden bg-lavender/60 px-5 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-3 rotate-[-3deg] rounded-[2rem] bg-jc-purple opacity-80" />
          <SmartImage
            src={aboutImage}
            alt={t('about.imageAlt')}
            className="relative aspect-[4/5] w-full rounded-[1.75rem] shadow-glow"
          />
          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-white px-5 py-3 shadow-soft sm:-right-6">
            <p className="font-script text-3xl leading-none text-jpurple">{t('about.badgeTitle')}</p>
            <p className="text-xs text-plum/60">{t('about.badgeSub')}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-jpurple/80">{t('about.eyebrow')}</p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-jpurple sm:text-4xl">{t('about.title')}</h2>
          <p className="mt-5 leading-relaxed text-plum/75">{t('about.p1')}</p>
          <p className="mt-4 leading-relaxed text-plum/75">{t('about.p2')}</p>
          <p className="mt-6 font-script text-3xl text-jpurple">— {t('about.sig')}</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {points.map((p, i) => {
              const Icon = ICONS[i] || HandHeart;
              return (
                <li key={p} className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium shadow-sm">
                  <Icon className="h-4 w-4 shrink-0 text-jpurple" /> {p}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
