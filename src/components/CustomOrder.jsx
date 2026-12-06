import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Gift } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { translations } from '../data/i18n';
import { buildCustomMessage, todayISO, waLink } from '../lib/order';
import { digitsOnly, validateCustom } from '../lib/validate';
import SectionHeading from './ui/SectionHeading';
import Field, { inputCls } from './ui/Field';
import { WhatsAppIcon } from './ui/BrandIcons';

const EMPTY = { name: '', phone: '', what: '', budget: '', occasion: '', neededBy: '', refLink: '' };

export default function CustomOrder() {
  const { t } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (submitted) setErrors(validateCustom(form));
  }, [form, submitted]);

  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === 'phone') v = digitsOnly(v, 10);
    setForm((f) => ({ ...f, [k]: v }));
    setSent(false);
  };
  const err = (k) => (errors[k] ? t(errors[k]) : '');
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `c-${k}-error` : undefined });

  const submit = (e) => {
    e.preventDefault();
    const found = validateCustom(form);
    setSubmitted(true);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`c-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const trimmed = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    // Budget is sent in English so every request reads the same in WhatsApp
    const budget = trimmed.budget === '' ? '' : translations.en.custom.budgetOptions[Number(trimmed.budget)];
    window.open(waLink(buildCustomMessage({ ...trimmed, budget })), '_blank', 'noopener');
    setSent(true);
    setSubmitted(false);
    setForm(EMPTY);
  };

  const steps = t('custom.steps');
  const budgets = t('custom.budgetOptions');

  return (
    <section id="custom" className="relative overflow-hidden px-5 py-20">
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-jpink/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-jpurple/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <SectionHeading
            align="left"
            eyebrow={t('custom.eyebrow')}
            title={t('custom.title')}
            subtitle={t('custom.subtitle')}
          />
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="flex items-center gap-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-jc-gradient font-display text-lg font-semibold text-white shadow-soft">
                  {i + 1}
                </span>
                <span className="font-medium text-plum/85">{s}</span>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.form
          noValidate
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="space-y-4 rounded-3xl bg-white p-5 shadow-glow sm:p-8"
        >
          <div className="flex items-center gap-3 pb-1">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-lavender text-jpurple">
              <Gift className="h-5 w-5" />
            </span>
            <p className="font-display text-xl font-semibold">{t('nav.custom')}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('custom.name')} htmlFor="c-name" error={err('name')}>
              <input id="c-name" autoComplete="name" value={form.name} onChange={set('name')} className={inputCls(!!errors.name)} {...aria('name')} />
            </Field>
            <Field label={t('custom.phone')} htmlFor="c-phone" error={err('phone')}>
              <input
                id="c-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={form.phone}
                onChange={set('phone')}
                placeholder="98765 43210"
                className={inputCls(!!errors.phone)}
                {...aria('phone')}
              />
            </Field>
          </div>

          <Field label={t('custom.what')} htmlFor="c-what" error={err('what')}>
            <textarea
              id="c-what"
              rows={3}
              value={form.what}
              onChange={set('what')}
              placeholder={t('custom.whatPh')}
              className={`${inputCls(!!errors.what)} resize-none`}
              {...aria('what')}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t('custom.budget')} htmlFor="c-budget">
              <select
                id="c-budget"
                value={form.budget}
                onChange={set('budget')}
                className={`${inputCls(false)} cursor-pointer ${form.budget === '' ? 'text-plum/40' : ''}`}
              >
                <option value="">{t('custom.budgetPh')}</option>
                {budgets.map((b, i) => (
                  <option key={b} value={i} className="text-plum">
                    {b}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t('custom.neededBy')} htmlFor="c-neededBy">
              <input
                id="c-neededBy"
                type="date"
                min={todayISO()}
                value={form.neededBy}
                onChange={set('neededBy')}
                className={inputCls(false)}
              />
            </Field>
          </div>

          <Field label={t('custom.occasion')} htmlFor="c-occasion">
            <input id="c-occasion" value={form.occasion} onChange={set('occasion')} placeholder={t('custom.occasionPh')} className={inputCls(false)} />
          </Field>

          <Field label={t('custom.refLink')} htmlFor="c-refLink" error={err('refLink')}>
            <input
              id="c-refLink"
              type="url"
              inputMode="url"
              value={form.refLink}
              onChange={set('refLink')}
              placeholder={t('product.refLinkPh')}
              className={inputCls(!!errors.refLink)}
              {...aria('refLink')}
            />
          </Field>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp py-3.5 font-semibold text-white shadow-[0_14px_30px_-12px_rgba(37,211,102,0.7)]"
          >
            <WhatsAppIcon /> {t('custom.send')}
          </motion.button>

          <AnimatePresence>
            {sent && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-start gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> {t('custom.sent')}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
