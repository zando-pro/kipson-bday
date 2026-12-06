import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import SectionHeading from './ui/SectionHeading';

export default function FAQ() {
  const { t } = useStore();
  const [open, setOpen] = useState(0);
  const items = t('faq.items');

  return (
    <section id="faq" className="bg-lavender/60 px-5 py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={t('faq.eyebrow')} title={t('faq.title')} />
        <ul className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-jpurple"
                  >
                    {item.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                        isOpen ? 'bg-jc-purple text-white' : 'bg-lavender text-jpurple'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="px-5 pb-5 leading-relaxed text-plum/75">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
