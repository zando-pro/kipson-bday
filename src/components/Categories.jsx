import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { categories } from '../data/products';
import { scrollToSection } from '../lib/hooks';
import SectionHeading from './ui/SectionHeading';
import SmartImage from './ui/SmartImage';

export default function Categories() {
  const { t, setCategory } = useStore();

  const pick = (id) => {
    setCategory(id);
    scrollToSection('shop');
  };

  return (
    <section id="categories" className="px-5 pb-8 pt-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('categories.eyebrow')}
          title={t('categories.title')}
          subtitle={t('categories.subtitle')}
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {categories.map((c, i) => (
            <motion.button
              key={c.id}
              type="button"
              onClick={() => pick(c.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-2xl text-left shadow-soft focus:outline-none focus-visible:ring-4 focus-visible:ring-jpink/40"
            >
              <SmartImage
                src={c.image}
                alt={t(`categories.${c.id}`)}
                className="aspect-[4/5] w-full sm:aspect-[4/3]"
                imgClassName="transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                <div>
                  <h3 className="font-display text-lg font-semibold leading-tight text-white sm:text-xl">
                    {t(`categories.${c.id}`)}
                  </h3>
                  <span className="mt-1 hidden text-xs font-medium text-white/80 sm:inline">
                    {t('categories.explore')} →
                  </span>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90 text-jpurple transition group-hover:bg-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
