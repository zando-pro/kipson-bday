import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const BURST = Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6);

/** Wishlist heart with a pop + little burst when added. */
// `className` must include a position (e.g. 'absolute right-3 top-3'); defaults to 'relative'.
export default function HeartButton({ productId, className = 'relative', size = 'h-5 w-5' }) {
  const { isWishlisted, toggleWishlist, t } = useStore();
  const active = isWishlisted(productId);
  const [burstKey, setBurstKey] = useState(0);

  const onClick = (e) => {
    e.stopPropagation();
    if (!active) setBurstKey((k) => k + 1);
    toggleWishlist(productId);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? t('product.removeWishlist') : t('product.saveWishlist')}
      className={`grid place-items-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:scale-105 ${className}`}
    >
      <motion.span
        key={active ? 'on' : 'off'}
        initial={{ scale: active ? 0.4 : 1 }}
        animate={{ scale: active ? [0.4, 1.35, 1] : 1 }}
        transition={{ duration: 0.45 }}
        className="grid place-items-center"
      >
        <Heart className={`${size} ${active ? 'fill-jpink text-jpink' : 'text-plum/70'}`} />
      </motion.span>

      <AnimatePresence>
        {burstKey > 0 && active && (
          <span key={burstKey} className="pointer-events-none absolute inset-0">
            {BURST.map((angle, i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-jpink"
                initial={{ x: '-50%', y: '-50%', opacity: 1, scale: 1 }}
                animate={{
                  x: `calc(-50% + ${Math.cos(angle) * 22}px)`,
                  y: `calc(-50% + ${Math.sin(angle) * 22}px)`,
                  opacity: 0,
                  scale: 0.4,
                }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            ))}
          </span>
        )}
      </AnimatePresence>
    </button>
  );
}
