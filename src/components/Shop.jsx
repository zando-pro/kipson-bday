import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { categories, products } from '../data/products';
import SectionHeading from './ui/SectionHeading';
import ProductCard from './ProductCard';

const SORTS = [
  { id: 'featured', key: 'shop.sortFeatured' },
  { id: 'low', key: 'shop.sortLow' },
  { id: 'high', key: 'shop.sortHigh' },
  { id: 'new', key: 'shop.sortNew' },
];

export default function Shop() {
  const { t, category, setCategory } = useStore();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => category === 'all' || p.category === category);
    if (q) {
      list = list.filter((p) =>
        [p.name.en, p.name.ta, p.description.en, p.description.ta, t(`categories.${p.category}`)]
          .join(' ')
          .toLowerCase()
          .includes(q),
      );
    }
    const sorted = [...list];
    if (sort === 'low') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'high') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'new') sorted.sort((a, b) => (b.addedOn || '').localeCompare(a.addedOn || ''));
    // "Featured": in-stock first, keeping the order from products.js
    if (sort === 'featured') sorted.sort((a, b) => Number(b.inStock) - Number(a.inStock));
    return sorted;
  }, [category, query, sort, t]);

  const chips = [{ id: 'all' }, ...categories];
  const filtered = category !== 'all' || query;

  return (
    <section id="shop" className="bg-lavender/60 px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t('shop.eyebrow')} title={t('shop.title')} subtitle={t('shop.subtitle')} />

        {/* Search + sort */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">{t('shop.search')}</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-plum/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('shop.search')}
              className="w-full rounded-full border border-jpurple/10 bg-white py-3 pl-11 pr-10 text-[15px] text-plum shadow-sm outline-none transition placeholder:text-plum/40 focus:border-jpurple focus:ring-4 focus:ring-jpurple/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('shop.clearSearch')}
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-plum/50 hover:bg-lavender"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <label className="relative sm:w-60">
            <span className="sr-only">{t('shop.sort')}</span>
            <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-plum/40" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full cursor-pointer appearance-none rounded-full border border-jpurple/10 bg-white py-3 pl-11 pr-8 text-[15px] text-plum shadow-sm outline-none focus:border-jpurple focus:ring-4 focus:ring-jpurple/15"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {t(s.key)}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-plum/50">▾</span>
          </label>
        </div>

        {/* Category chips */}
        <div className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {chips.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                aria-pressed={active}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  active ? 'text-white' : 'bg-white text-plum/80 shadow-sm hover:text-plum'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="chip-pill"
                    className="absolute inset-0 rounded-full bg-jc-purple shadow-soft"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{t(`categories.${c.id}`)}</span>
              </button>
            );
          })}
        </div>

        <p className="mb-4 text-sm text-plum/60" aria-live="polite">
          {t('shop.count', { n: visible.length })}
        </p>

        {visible.length > 0 ? (
          <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-2xl bg-white p-10 text-center shadow-soft">
            <p className="text-plum/70">{t('shop.empty')}</p>
            {filtered && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="mt-4 rounded-full bg-jc-purple px-5 py-2.5 text-sm font-semibold text-white shadow-soft"
              >
                {t('shop.clear')}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
