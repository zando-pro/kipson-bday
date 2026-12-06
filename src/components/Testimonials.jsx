import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { testimonials } from '../data/site';
import SectionHeading from './ui/SectionHeading';

export default function Testimonials() {
  const { t } = useStore();
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const go = (step) => setState(([i]) => [(i + step + count) % count, step]);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setState(([i]) => [(i + 1) % count, 1]), 5500);
    return () => clearInterval(id);
  }, [paused, count]);

  const r = testimonials[index];

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={t('testimonials.eyebrow')} title={t('testimonials.title')} />

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative min-h-[17rem] overflow-hidden rounded-3xl bg-white p-7 shadow-glow sm:min-h-[15rem] sm:p-10">
            <Quote className="absolute right-6 top-6 h-14 w-14 text-lavender" aria-hidden="true" />
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.35 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) go(1);
                  else if (info.offset.x > 50) go(-1);
                }}
                className="relative"
              >
                <div className="flex gap-1" aria-label={`${r.rating} / 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-plum/20'}`}
                    />
                  ))}
                </div>
                <blockquote lang={r.lang} className="mt-5 font-display text-lg leading-relaxed text-plum sm:text-xl">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-jc-gradient font-semibold text-white">
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold">{r.name}</span>
                    <span className="block text-sm text-plum/60">{r.city}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t('testimonials.prev')}
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-plum shadow-soft transition hover:bg-lavender"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`${i + 1} / ${count}`}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-jc-gradient' : 'w-2 bg-jpurple/20'}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t('testimonials.next')}
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-plum shadow-soft transition hover:bg-lavender"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
