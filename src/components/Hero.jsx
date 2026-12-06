import { motion } from 'framer-motion';
import { ArrowRight, Gift, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { heroImages } from '../data/products';
import SmartImage from './ui/SmartImage';
import Petals from './ui/Petals';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

// Collage tiles: position, tilt and float timing
const TILES = [
  { cls: 'left-0 top-6 w-[46%] rotate-[-6deg]', dur: 6 },
  { cls: 'right-2 top-0 w-[44%] rotate-[5deg]', dur: 7 },
  { cls: 'left-[8%] bottom-0 w-[42%] rotate-[4deg]', dur: 6.5 },
  { cls: 'right-0 bottom-8 w-[46%] rotate-[-4deg]', dur: 7.5 },
];

export default function Hero() {
  const { t } = useStore();

  return (
    <section id="home" className="relative overflow-hidden bg-jc-gradient pb-24 pt-28 text-white sm:pt-32 lg:pb-32">
      {/* soft glow blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-jpink/40 blur-3xl" />
      <Petals />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <motion.p
            {...fadeUp(0)}
            className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur lg:mx-0"
          >
            <Sparkles className="h-3.5 w-3.5" /> {t('hero.eyebrow')}
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-script text-7xl leading-none drop-shadow-[0_4px_20px_rgba(74,26,92,0.35)] sm:text-8xl lg:text-9xl"
          >
            Jen Craftz
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-5 font-display text-xl font-medium sm:text-2xl">
            {t('hero.tagline')}
          </motion.p>

          <motion.p {...fadeUp(0.3)} className="mx-auto mt-4 max-w-xl text-white/85 lg:mx-0">
            {t('hero.sub')}
          </motion.p>

          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <motion.a
              href="#shop"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-jpurple-deep px-7 py-3.5 font-semibold text-white shadow-glow transition hover:bg-plum sm:w-auto"
            >
              {t('hero.shopNow')} <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              href="#custom"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white bg-white px-7 py-3.5 font-semibold text-jpurple shadow-glow sm:w-auto"
            >
              <Gift className="h-4 w-4" /> {t('hero.custom')}
            </motion.a>
          </motion.div>

          <motion.p {...fadeUp(0.5)} className="mt-5 text-sm text-white/75">
            ✨ {t('hero.small')}
          </motion.p>
        </div>

        {/* Product collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          {heroImages.slice(0, 4).map((src, i) => (
            <motion.div
              key={src}
              className={`absolute ${TILES[i].cls}`}
              animate={{ y: [0, i % 2 ? 10 : -10, 0] }}
              transition={{ duration: TILES[i].dur, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="rounded-2xl bg-white p-2 shadow-glow">
                <SmartImage
                  src={src}
                  alt=""
                  eager
                  className="aspect-[4/5] w-full rounded-xl"
                />
              </div>
            </motion.div>
          ))}
          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-5 py-2 font-script text-3xl text-jpurple shadow-glow">
            {t('hero.collage')}
          </div>
        </motion.div>
      </div>

      {/* wave into the next section */}
      <svg
        className="absolute inset-x-0 bottom-0 h-16 w-full text-blush sm:h-20"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0 40c240 40 480 40 720 20S1200 0 1440 30v50H0z" />
      </svg>
    </section>
  );
}
