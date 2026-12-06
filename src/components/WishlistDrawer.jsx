import { useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore, productById } from '../context/StoreContext';
import { formatPrice } from '../lib/order';
import { sized } from '../lib/image';
import Drawer from './ui/Drawer';
import SmartImage from './ui/SmartImage';

export default function WishlistDrawer() {
  const { t, loc, wishlist, toggleWishlist, addToCart, setWishlistOpen, setActiveProductId } = useStore();
  const close = useCallback(() => setWishlistOpen(false), [setWishlistOpen]);
  const items = wishlist.map((id) => productById[id]).filter(Boolean);

  const view = (id) => {
    setWishlistOpen(false);
    setActiveProductId(id);
  };

  const add = (p) => {
    if (p.customisable) return view(p.id);
    addToCart(p, { color: p.colors[0]?.en || '' });
  };

  return (
    <Drawer title={t('wishlist.title')} onClose={close} closeLabel={t('product.close')}>
      {items.length === 0 ? (
        <div className="flex flex-col items-center px-8 py-16 text-center">
          <div className="mb-4 grid h-20 w-20 place-items-center rounded-full bg-lavender">
            <Heart className="h-9 w-9 text-jpink" />
          </div>
          <p className="font-display text-xl font-semibold text-jpurple">{t('wishlist.empty')}</p>
          <p className="mt-1 text-plum/60">{t('wishlist.emptySub')}</p>
        </div>
      ) : (
        <ul className="space-y-3 p-4">
          <AnimatePresence initial={false}>
            {items.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 60 }}
                className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm"
              >
                <button type="button" onClick={() => view(p.id)} className="shrink-0" aria-label={t('product.view')}>
                  <SmartImage src={sized(p.images[0], 200)} alt={loc(p.name)} className="h-20 w-20 rounded-xl" />
                </button>
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => view(p.id)}
                    className="text-left font-semibold leading-snug text-jpurple hover:text-jpurple-deep"
                  >
                    {loc(p.name)}
                  </button>
                  <p className="mt-0.5 font-bold text-jpurple">{formatPrice(p.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => add(p)}
                      disabled={!p.inStock}
                      className="inline-flex items-center gap-1.5 rounded-full bg-jc-purple px-3.5 py-1.5 text-xs font-semibold text-white disabled:bg-none disabled:bg-plum/20 disabled:text-plum/60"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {p.inStock ? t('product.addToCart') : t('badge.outOfStock')}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p.id)}
                      aria-label={t('product.removeWishlist')}
                      className="grid h-8 w-8 place-items-center rounded-full text-plum/40 transition hover:bg-rose-50 hover:text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </Drawer>
  );
}
