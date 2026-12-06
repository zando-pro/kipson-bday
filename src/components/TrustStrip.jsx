import { motion } from 'framer-motion';
import { HandHeart, MessageCircle, Palette, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ITEMS = [
  { icon: HandHeart, key: 'trust.handmade' },
  { icon: Palette, key: 'trust.custom' },
  { icon: Truck, key: 'trust.delivery' },
  { icon: MessageCircle, key: 'trust.whatsapp' },
];

export default function TrustStrip() {
  const { t } = useStore();
  return (
    <section className="relative z-10 -mt-12 px-5">
      <motion.ul
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-5xl grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-soft sm:p-6 lg:grid-cols-4 lg:gap-6"
      >
        {ITEMS.map(({ icon: Icon, key }) => (
          <li key={key} className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-jc-gradient text-white shadow-soft">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold leading-snug text-plum">{t(key)}</span>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
