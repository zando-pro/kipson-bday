import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEscape, useLockBodyScroll } from '../../lib/hooks';

/** Slide-in panel from the right with a dimmed backdrop. */
export default function Drawer({ title, onClose, children, footer, closeLabel = 'Close' }) {
  useLockBodyScroll();
  useEscape(onClose);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <motion.div
        className="absolute inset-0 bg-plum/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-blush shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-jpurple/10 bg-white/70 px-5 py-4 backdrop-blur">
          <h2 className="font-display text-xl font-semibold text-jpurple">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="grid h-9 w-9 place-items-center rounded-full text-plum transition hover:bg-lavender"
          >
            <X className="h-5 w-5" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && (
          <footer className="border-t border-jpurple/10 bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            {footer}
          </footer>
        )}
      </motion.aside>
    </div>
  );
}
