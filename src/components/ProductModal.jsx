import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Link2, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../lib/order';
import { isLink } from '../lib/validate';
import { useEscape, useLockBodyScroll } from '../lib/hooks';
import SmartImage from './ui/SmartImage';
import Badge from './ui/Badge';
import HeartButton from './ui/HeartButton';
import QtyStepper from './ui/QtyStepper';
import Field, { inputCls } from './ui/Field';

const slide = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0.4 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0.4 }),
};

function Carousel({ images, alt, t }) {
  const [[index, dir], setState] = useState([0, 0]);
  const count = images.length;
  const go = (step) => setState(([i]) => [(i + step + count) % count, step]);

  return (
    <div className="relative">
      <div className="relative aspect-square overflow-hidden bg-lavender md:rounded-l-3xl">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <SmartImage src={images[index]} alt={`${alt} (${index + 1}/${count})`} eager className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t('product.prev')}
            className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum shadow-soft backdrop-blur transition hover:bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t('product.next')}
            className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum shadow-soft backdrop-blur transition hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setState([i, i > index ? 1 : -1])}
                aria-label={`${i + 1}/${count}`}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-2 bg-white/60'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function ProductModal({ product }) {
  const { t, loc, addToCart, setActiveProductId } = useStore();
  const close = useCallback(() => setActiveProductId(null), [setActiveProductId]);
  useLockBodyScroll();
  useEscape(close);

  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.colors[0]?.en || '');
  const [personalise, setPersonalise] = useState('');
  const [refLink, setRefLink] = useState('');
  const [linkError, setLinkError] = useState('');

  const onAdd = () => {
    if (refLink.trim() && !isLink(refLink)) {
      setLinkError(t('errors.link'));
      return;
    }
    addToCart(product, { qty, color, personalise, refLink });
    close();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6" role="dialog" aria-modal="true" aria-label={loc(product.name)}>
      <motion.div
        className="absolute inset-0 bg-plum/45 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={close}
      />

      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-3xl bg-white shadow-2xl md:grid md:grid-cols-2 md:overflow-hidden md:rounded-3xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label={t('product.close')}
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-plum shadow-soft backdrop-blur transition hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative md:self-start">
          <Carousel images={product.images} alt={loc(product.name)} t={t} />
          <Badge product={product} className="absolute left-3 top-3" />
        </div>

        <div className="flex flex-col p-5 sm:p-7 md:max-h-[92vh] md:overflow-y-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-jpurple/70">
            {t(`categories.${product.category}`)}
          </p>
          <h2 className="mt-1 pr-8 font-display text-2xl font-semibold leading-tight text-jpurple sm:text-3xl">
            {loc(product.name)}
          </h2>
          <p className="mt-2 text-2xl font-bold text-jpurple">{formatPrice(product.price)}</p>
          <p className="mt-4 leading-relaxed text-plum/75">{loc(product.description)}</p>

          {product.colors.length > 0 && (
            <fieldset className="mt-6">
              <legend className="mb-2 text-sm font-semibold text-plum">
                {t('product.color')}:{' '}
                <span className="font-normal text-plum/70">
                  {loc(product.colors.find((c) => c.en === color))}
                </span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => {
                  const active = c.en === color;
                  return (
                    <button
                      key={c.en}
                      type="button"
                      onClick={() => setColor(c.en)}
                      aria-pressed={active}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
                        active
                          ? 'border-jpurple bg-jpurple/10 text-plum ring-2 ring-jpurple/30'
                          : 'border-jpurple/15 text-plum/80 hover:border-jpink/50'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                      {loc(c)}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {product.customisable && (
            <div className="mt-6 space-y-4 rounded-2xl bg-lavender/60 p-4">
              <Field
                label={
                  <span className="flex items-center gap-2 font-semibold text-jpurple">
                    <Sparkles className="h-4 w-4" /> {t('product.personalise')}
                  </span>
                }
                htmlFor="personalise"
                hint={t('product.personaliseHint')}
              >
                <textarea
                  id="personalise"
                  rows={2}
                  maxLength={120}
                  value={personalise}
                  onChange={(e) => setPersonalise(e.target.value)}
                  placeholder={t('product.personalisePh')}
                  className={`${inputCls(false)} resize-none`}
                />
              </Field>
              <Field label={t('product.refLink')} htmlFor="refLink" error={linkError}>
                <div className="relative">
                  <Link2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-plum/40" />
                  <input
                    id="refLink"
                    type="url"
                    inputMode="url"
                    value={refLink}
                    onChange={(e) => {
                      setRefLink(e.target.value);
                      if (linkError) setLinkError('');
                    }}
                    placeholder={t('product.refLinkPh')}
                    aria-invalid={!!linkError}
                    className={`${inputCls(!!linkError)} pl-10`}
                  />
                </div>
              </Field>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-plum">{t('product.quantity')}</span>
            <QtyStepper value={qty} onChange={(v) => setQty(Math.max(1, Math.min(99, v)))} />
          </div>

          <div className="sticky bottom-0 -mx-5 mt-6 flex items-center gap-3 bg-white px-5 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-3 sm:-mx-7 sm:px-7 md:static md:mx-0 md:mt-auto md:px-0 md:pt-6">
            <HeartButton productId={product.id} className="relative h-12 w-12 shrink-0 border border-jpurple/15" />
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onAdd}
              disabled={!product.inStock}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-jc-purple font-semibold text-white shadow-glow transition disabled:cursor-not-allowed disabled:bg-none disabled:bg-plum/20 disabled:text-plum/60 disabled:shadow-none"
            >
              <ShoppingBag className="h-5 w-5" />
              {product.inStock
                ? `${t('product.addToCart')} · ${formatPrice(product.price * qty)}`
                : t('product.outOfStock')}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
