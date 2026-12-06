import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import Logo from './ui/Logo';

const LINKS = [
  { id: 'home', key: 'nav.home' },
  { id: 'shop', key: 'nav.shop' },
  { id: 'custom', key: 'nav.custom' },
  { id: 'about', key: 'nav.about' },
  { id: 'contact', key: 'nav.contact' },
];

function LangToggle({ className = '' }) {
  const { lang, setLang, t } = useStore();
  return (
    <div
      role="group"
      aria-label={t('nav.language')}
      className={`flex items-center rounded-full bg-lavender/80 p-0.5 text-xs font-semibold ${className}`}
    >
      {[
        ['en', 'EN'],
        ['ta', 'தமிழ்'],
      ].map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`relative rounded-full px-3 py-1.5 transition-colors ${
            lang === code ? 'text-white' : 'text-plum/70 hover:text-plum'
          }`}
        >
          {lang === code && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-jc-gradient shadow-soft"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  );
}

function CountBadge({ count }) {
  if (!count) return null;
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.4 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-jc-gradient px-1 text-[10px] font-bold text-white ring-2 ring-white"
    >
      {count > 99 ? '99+' : count}
    </motion.span>
  );
}

export default function Navbar() {
  const { t, cartCount, wishlist, setCartOpen, setWishlistOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const iconBtn =
    'relative grid h-10 w-10 place-items-center rounded-full text-plum transition hover:bg-lavender';

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl border border-white/60 px-3 py-2 backdrop-blur-xl transition-all duration-300 sm:px-5 ${
          scrolled ? 'bg-white/80 shadow-soft' : 'bg-white/55'
        }`}
      >
        <a href="#home" className="shrink-0" aria-label="Jen Craftz home">
          <Logo className="h-10 w-auto sm:h-11" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="rounded-full px-3 py-2 text-sm font-medium text-plum/80 transition hover:bg-lavender hover:text-plum"
              >
                {t(l.key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <LangToggle className="mr-1 hidden sm:flex" />
          <button
            type="button"
            className={iconBtn}
            onClick={() => setWishlistOpen(true)}
            aria-label={t('nav.wishlist')}
          >
            <Heart className="h-5 w-5" />
            <CountBadge count={wishlist.length} />
          </button>
          <button
            type="button"
            className={iconBtn}
            onClick={() => setCartOpen(true)}
            aria-label={t('nav.cart')}
          >
            <ShoppingBag className="h-5 w-5" />
            <CountBadge count={cartCount} />
          </button>
          <button
            type="button"
            className={`${iconBtn} lg:hidden`}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={t('nav.menu')}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/60 bg-white/90 p-3 shadow-soft backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-medium text-plum transition hover:bg-lavender"
                  >
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-center justify-between border-t border-jpurple/10 px-4 pt-3">
              <span className="text-sm text-plum/60">{t('nav.language')}</span>
              <LangToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
