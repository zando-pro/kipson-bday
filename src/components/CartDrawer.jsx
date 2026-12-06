import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, Copy, Link2, ShoppingBag, Sparkles, Trash2, Truck } from 'lucide-react';
import { useStore, colorLabel } from '../context/StoreContext';
import { indianStates } from '../data/site';
import { buildOrderMessage, formatPrice, generateOrderId, waLink } from '../lib/order';
import { digitsOnly, validateCheckout } from '../lib/validate';
import { sized } from '../lib/image';
import Drawer from './ui/Drawer';
import SmartImage from './ui/SmartImage';
import QtyStepper from './ui/QtyStepper';
import Field, { inputCls } from './ui/Field';
import { WhatsAppIcon } from './ui/BrandIcons';

const CUSTOMER_KEY = 'jc_customer';
const EMPTY = { name: '', phone: '', address: '', city: '', state: '', pincode: '', occasion: '', notes: '' };

// Remembers delivery details on this device so repeat customers don't retype them.
function loadCustomer() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(CUSTOMER_KEY) || '{}'), occasion: '', notes: '' };
  } catch {
    return EMPTY;
  }
}

const stepAnim = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
  transition: { duration: 0.25 },
};

// ── Step 1: cart items ───────────────────────────────────────
function CartItems({ onBrowse }) {
  const { t, loc, cartLines, updateQty, removeFromCart } = useStore();

  if (cartLines.length === 0) {
    return (
      <div className="flex flex-col items-center px-8 py-16 text-center">
        <div className="mb-4 grid h-20 w-20 place-items-center rounded-full bg-lavender">
          <ShoppingBag className="h-9 w-9 text-jpurple" />
        </div>
        <p className="font-display text-xl font-semibold">{t('cart.empty')}</p>
        <p className="mt-1 text-plum/60">{t('cart.emptySub')}</p>
        <button
          type="button"
          onClick={onBrowse}
          className="mt-6 rounded-full bg-jc-gradient px-6 py-3 font-semibold text-white shadow-soft"
        >
          {t('cart.browse')}
        </button>
      </div>
    );
  }

  return (
    <ul className="space-y-3 p-4">
      <AnimatePresence initial={false}>
        {cartLines.map((line) => (
          <motion.li
            key={line.key}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 60, height: 0, marginTop: 0 }}
            className="flex gap-3 overflow-hidden rounded-2xl bg-white p-3 shadow-sm"
          >
            <SmartImage
              src={sized(line.product.images[0], 200)}
              alt={loc(line.product.name)}
              className="h-20 w-20 shrink-0 rounded-xl"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold leading-snug text-plum">{loc(line.product.name)}</p>
                <button
                  type="button"
                  onClick={() => removeFromCart(line.key)}
                  aria-label={t('cart.remove')}
                  className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-plum/40 transition hover:bg-rose-50 hover:text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              {line.color && (
                <p className="text-xs text-plum/60">{colorLabel(line.product, line.color, loc)}</p>
              )}
              {line.personalise && (
                <p className="mt-1 flex items-start gap-1 text-xs text-jpurple">
                  <Sparkles className="mt-0.5 h-3 w-3 shrink-0" />
                  <span className="break-words">
                    {t('cart.personalise')}: “{line.personalise}”
                  </span>
                </p>
              )}
              {line.refLink && (
                <p className="mt-0.5 flex items-center gap-1 text-xs text-plum/60">
                  <Link2 className="h-3 w-3 shrink-0" />
                  <a href={line.refLink} target="_blank" rel="noreferrer" className="truncate underline">
                    {t('cart.reference')}
                  </a>
                </p>
              )}
              <div className="mt-2 flex items-center justify-between">
                <QtyStepper small value={line.qty} min={0} onChange={(v) => updateQty(line.key, v)} />
                <span className="font-bold text-plum">{formatPrice(line.total)}</span>
              </div>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

// ── Step 2: delivery details ─────────────────────────────────
function CheckoutForm({ form, setForm, errors }) {
  const { t, cartLines, cartCount, subtotal, loc } = useStore();
  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === 'phone') v = digitsOnly(v, 10);
    if (k === 'pincode') v = digitsOnly(v, 6);
    setForm((f) => ({ ...f, [k]: v }));
  };
  const err = (k) => (errors[k] ? t(errors[k]) : '');
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-error` : undefined });

  return (
    <form id="checkout-form" noValidate className="space-y-4 p-5" onSubmit={(e) => e.preventDefault()}>
      <details className="rounded-2xl bg-white p-4 shadow-sm">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
          <span>
            {t('checkout.summary')} · {t('cart.items', { n: cartCount })}
          </span>
          <span className="text-jpurple">{formatPrice(subtotal)}</span>
        </summary>
        <ul className="mt-3 space-y-1.5 border-t border-jpurple/10 pt-3 text-sm text-plum/75">
          {cartLines.map((l) => (
            <li key={l.key} className="flex justify-between gap-3">
              <span className="min-w-0 truncate">
                {loc(l.product.name)} × {l.qty}
              </span>
              <span className="shrink-0">{formatPrice(l.total)}</span>
            </li>
          ))}
        </ul>
      </details>

      <Field label={t('checkout.name')} htmlFor="name" error={err('name')}>
        <input id="name" autoComplete="name" value={form.name} onChange={set('name')} className={inputCls(!!errors.name)} {...aria('name')} />
      </Field>

      <Field label={t('checkout.phone')} htmlFor="phone" error={err('phone')} hint={t('checkout.phoneHint')}>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-plum/50">+91</span>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={form.phone}
            onChange={set('phone')}
            placeholder="98765 43210"
            className={`${inputCls(!!errors.phone)} pl-13`}
            {...aria('phone')}
          />
        </div>
      </Field>

      <Field label={t('checkout.address')} htmlFor="address" error={err('address')}>
        <textarea
          id="address"
          rows={3}
          autoComplete="street-address"
          value={form.address}
          onChange={set('address')}
          placeholder={t('checkout.addressPh')}
          className={`${inputCls(!!errors.address)} resize-none`}
          {...aria('address')}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label={t('checkout.city')} htmlFor="city" error={err('city')}>
          <input id="city" autoComplete="address-level2" value={form.city} onChange={set('city')} className={inputCls(!!errors.city)} {...aria('city')} />
        </Field>
        <Field label={t('checkout.pincode')} htmlFor="pincode" error={err('pincode')}>
          <input
            id="pincode"
            inputMode="numeric"
            autoComplete="postal-code"
            value={form.pincode}
            onChange={set('pincode')}
            placeholder="600001"
            className={inputCls(!!errors.pincode)}
            {...aria('pincode')}
          />
        </Field>
      </div>

      <Field label={t('checkout.state')} htmlFor="state" error={err('state')}>
        <select
          id="state"
          autoComplete="address-level1"
          value={form.state}
          onChange={set('state')}
          className={`${inputCls(!!errors.state)} cursor-pointer ${form.state ? '' : 'text-plum/40'}`}
          {...aria('state')}
        >
          <option value="">{t('checkout.statePh')}</option>
          {indianStates.map((s) => (
            <option key={s} value={s} className="text-plum">
              {s}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t('checkout.occasion')} htmlFor="occasion">
        <input id="occasion" value={form.occasion} onChange={set('occasion')} placeholder={t('checkout.occasionPh')} className={inputCls(false)} />
      </Field>

      <Field label={t('checkout.notes')} htmlFor="notes">
        <textarea
          id="notes"
          rows={2}
          value={form.notes}
          onChange={set('notes')}
          placeholder={t('checkout.notesPh')}
          className={`${inputCls(false)} resize-none`}
        />
      </Field>
    </form>
  );
}

// ── Step 3: thank you ────────────────────────────────────────
function ThankYou({ order, onDone }) {
  const { t } = useStore();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the ID is still visible on screen */
    }
  };

  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        className="mb-6 grid h-24 w-24 place-items-center rounded-full bg-jc-gradient text-white shadow-glow"
      >
        <Check className="h-12 w-12" strokeWidth={3} />
      </motion.div>
      <h3 className="font-display text-3xl font-semibold">{t('thanks.title')}</h3>
      <p className="mt-3 max-w-sm text-plum/70">{t('thanks.sub')}</p>

      <div className="mt-6 w-full rounded-2xl bg-white p-5 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-widest text-plum/50">{t('thanks.orderId')}</p>
        <div className="mt-2 flex flex-col items-center gap-3">
          <span className="text-jc-gradient whitespace-nowrap font-mono text-xl font-bold sm:text-2xl">{order.id}</span>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-full bg-lavender px-3 py-1.5 text-xs font-semibold text-jpurple"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? t('thanks.copied') : t('thanks.copy')}
          </button>
        </div>
      </div>

      <a
        href={order.url}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-jpurple underline underline-offset-4"
      >
        <WhatsAppIcon className="h-4 w-4" /> {t('thanks.reopen')}
      </a>

      <button
        type="button"
        onClick={onDone}
        className="mt-8 w-full rounded-full bg-jc-gradient py-3.5 font-semibold text-white shadow-glow"
      >
        {t('thanks.done')}
      </button>
    </div>
  );
}

export default function CartDrawer() {
  const { t, cartLines, subtotal, clearCart, setCartOpen } = useStore();
  const [step, setStep] = useState('cart');
  const [form, setForm] = useState(loadCustomer);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const close = useCallback(() => setCartOpen(false), [setCartOpen]);

  const browse = () => {
    close();
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const placeOrder = () => {
    const found = validateCheckout(form);
    setSubmitted(true);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(first)?.focus();
      return;
    }

    const customer = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    const id = generateOrderId();
    const message = buildOrderMessage({
      orderId: id,
      subtotal,
      customer,
      lines: cartLines.map((l) => ({
        name: l.product.name.en,
        color: l.color,
        qty: l.qty,
        total: l.total,
        personalise: l.personalise,
        refLink: l.refLink,
      })),
    });
    const url = waLink(message);

    try {
      const { occasion, notes, ...keep } = customer;
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(keep));
    } catch {
      /* ignore */
    }

    window.open(url, '_blank', 'noopener');
    setOrder({ id, url });
    clearCart();
    setStep('thanks');
  };

  // After the first attempt, re-check fields as the customer fixes them
  useEffect(() => {
    if (submitted) setErrors(validateCheckout(form));
  }, [form, submitted]);

  const title = step === 'checkout' ? t('checkout.title') : t('cart.title');

  let footer = null;
  if (step === 'cart' && cartLines.length > 0) {
    footer = (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-plum/70">{t('cart.subtotal')}</span>
          <span className="text-xl font-bold text-plum">{formatPrice(subtotal)}</span>
        </div>
        <p className="flex items-start gap-2 rounded-xl bg-lavender/70 px-3 py-2.5 text-xs text-jpurple">
          <Truck className="mt-0.5 h-4 w-4 shrink-0" /> {t('cart.note')}
        </p>
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => setStep('checkout')}
          className="w-full rounded-full bg-jc-gradient py-3.5 font-semibold text-white shadow-glow"
        >
          {t('cart.checkout')}
        </motion.button>
      </div>
    );
  } else if (step === 'checkout') {
    footer = (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-plum/70">{t('cart.subtotal')}</span>
          <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
        </div>
        <p className="text-xs text-plum/60">{t('cart.note')}</p>
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={placeOrder}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp py-3.5 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(37,211,102,0.7)]"
        >
          <WhatsAppIcon /> {t('checkout.place')}
        </motion.button>
      </div>
    );
  }

  return (
    <Drawer title={title} onClose={close} footer={footer} closeLabel={t('product.close')}>
      {step === 'checkout' && (
        <button
          type="button"
          onClick={() => setStep('cart')}
          className="mx-5 mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-jpurple"
        >
          <ArrowLeft className="h-4 w-4" /> {t('checkout.back')}
        </button>
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={step} {...stepAnim}>
          {step === 'cart' && <CartItems onBrowse={browse} />}
          {step === 'checkout' && (
            <CheckoutForm form={form} setForm={setForm} errors={errors} />
          )}
          {step === 'thanks' && order && <ThankYou order={order} onDone={close} />}
        </motion.div>
      </AnimatePresence>
    </Drawer>
  );
}
