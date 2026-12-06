import { motion } from 'framer-motion';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../lib/order';
import { sized } from '../lib/image';
import SmartImage from './ui/SmartImage';
import Badge from './ui/Badge';
import HeartButton from './ui/HeartButton';

export default function ProductCard({ product }) {
  const { t, loc, addToCart, setActiveProductId } = useStore();
  const open = () => setActiveProductId(product.id);

  // Customisable products open the detail view so the customer can personalise them.
  const onAdd = (e) => {
    e.stopPropagation();
    if (product.customisable) return open();
    addToCart(product, { color: product.colors[0]?.en || '' });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -6 }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow hover:shadow-glow"
      onClick={open}
    >
      <div className="relative">
        <SmartImage
          src={sized(product.images[0], 600)}
          alt={loc(product.name)}
          className="aspect-square w-full"
          imgClassName={`transition-transform duration-700 group-hover:scale-105 ${
            product.inStock ? '' : 'grayscale-[40%]'
          }`}
        />
        <Badge product={product} className="absolute left-3 top-3" />
        <HeartButton productId={product.id} className="absolute right-3 top-3 h-9 w-9" size="h-4 w-4" />
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-jpurple/70">
          {t(`categories.${product.category}`)}
        </p>
        <h3 className="mt-1 line-clamp-2 font-display text-[15px] font-semibold leading-snug text-jpurple sm:text-base">
          {loc(product.name)}
        </h3>
        {product.customisable && (
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-jpurple/80">
            <Sparkles className="h-3 w-3" /> {t('product.customisable')}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="text-lg font-bold text-jpurple">{formatPrice(product.price)}</span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onAdd}
            disabled={!product.inStock}
            aria-label={`${t('product.addToCart')}: ${loc(product.name)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-jc-purple px-3 py-2 text-xs font-semibold text-white shadow-soft transition disabled:cursor-not-allowed disabled:bg-none disabled:bg-plum/20 disabled:text-plum/60 disabled:shadow-none sm:px-4"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden min-[380px]:inline">
              {product.inStock ? t('product.quickAdd') : t('badge.outOfStock')}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
