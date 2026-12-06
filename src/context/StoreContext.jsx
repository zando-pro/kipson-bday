import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { translations } from '../data/i18n';
import { products } from '../data/products';

const StoreContext = createContext(null);

export const productById = Object.fromEntries(products.map((p) => [p.id, p]));

const KEYS = { cart: 'jc_cart', wishlist: 'jc_wishlist', lang: 'jc_lang' };

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked (private mode): the app still works */
  }
}

export function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => (load(KEYS.lang, 'en') === 'ta' ? 'ta' : 'en'));
  // Drop saved items whose product was removed from products.js
  const [cart, setCart] = useState(() =>
    load(KEYS.cart, []).filter((i) => i && productById[i.productId]),
  );
  const [wishlist, setWishlist] = useState(() =>
    load(KEYS.wishlist, []).filter((id) => productById[id]),
  );

  const [toast, setToast] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [activeProductId, setActiveProductId] = useState(null);
  const [category, setCategory] = useState('all');

  useEffect(() => save(KEYS.lang, lang), [lang]);
  useEffect(() => save(KEYS.cart, cart), [cart]);
  useEffect(() => save(KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  /** t('cart.title') → text in the current language (falls back to English). */
  const t = useCallback(
    (path, vars) => {
      const get = (obj) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
      let value = get(translations[lang]) ?? get(translations.en) ?? path;
      if (typeof value === 'string' && vars) {
        value = value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '').toString());
      }
      return value;
    },
    [lang],
  );

  /** loc({ en, ta }) → the text for the current language. */
  const loc = useCallback((field) => (field ? field[lang] || field.en || '' : ''), [lang]);

  const toastTimer = useRef();
  const showToast = useCallback((message, icon = 'bag') => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, icon });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart = useCallback(
    (product, { qty = 1, color = '', personalise = '', refLink = '' } = {}) => {
      const p = personalise.trim();
      const r = refLink.trim();
      const key = [product.id, color, p, r].join('|');
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, 99) } : i));
        }
        return [...prev, { key, productId: product.id, qty, color, personalise: p, refLink: r }];
      });
      showToast(t('toast.added', { name: loc(product.name) }), 'bag');
    },
    [showToast, t, loc],
  );

  const updateQty = useCallback((key, qty) => {
    setCart((prev) =>
      qty < 1 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 99) } : i)),
    );
  }, []);

  const removeFromCart = useCallback((key) => setCart((prev) => prev.filter((i) => i.key !== key)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist]);
  const toggleWishlist = useCallback(
    (id) => {
      const adding = !wishlist.includes(id);
      setWishlist((prev) => (adding ? [...prev, id] : prev.filter((x) => x !== id)));
      showToast(t(adding ? 'toast.wishAdd' : 'toast.wishRemove'), 'heart');
    },
    [wishlist, showToast, t],
  );

  const cartLines = useMemo(
    () =>
      cart
        .map((item) => {
          const product = productById[item.productId];
          return product ? { ...item, product, total: product.price * item.qty } : null;
        })
        .filter(Boolean),
    [cart],
  );
  const cartCount = cartLines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = cartLines.reduce((sum, l) => sum + l.total, 0);

  const value = {
    lang,
    setLang,
    t,
    loc,
    cartLines,
    cartCount,
    subtotal,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    wishlist,
    isWishlisted,
    toggleWishlist,
    toast,
    cartOpen,
    setCartOpen,
    wishlistOpen,
    setWishlistOpen,
    activeProductId,
    setActiveProductId,
    category,
    setCategory,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}

/** Colour option in the current language, given the English colour name saved in the cart. */
export function colorLabel(product, colorEn, loc) {
  const c = product.colors.find((x) => x.en === colorEn);
  return c ? loc(c) : colorEn;
}
