import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast, setCartOpen, t } = useStore();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-full bg-plum px-4 py-3 text-sm font-medium text-white shadow-glow"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-jc-gradient">
              {toast.icon === 'heart' ? (
                <motion.span animate={{ scale: [1, 1.35, 1] }} transition={{ duration: 0.5 }}>
                  <Heart className="h-4 w-4 fill-white" />
                </motion.span>
              ) : (
                <ShoppingBag className="h-4 w-4" />
              )}
            </span>
            <span className="line-clamp-2">{toast.message}</span>
            {toast.icon === 'bag' && (
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="ml-1 shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold hover:bg-white/25"
              >
                {t('nav.cart')}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
