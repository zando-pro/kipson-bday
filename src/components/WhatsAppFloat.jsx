import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { waLink } from '../lib/order';
import { WhatsAppIcon } from './ui/BrandIcons';

export default function WhatsAppFloat() {
  const { t } = useStore();

  return (
    <motion.a
      href={waLink(t('float.greeting'))}
      target="_blank"
      rel="noreferrer"
      aria-label={t('float.label')}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.65)] sm:h-16 sm:w-16"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-40" aria-hidden="true" />
      <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-plum opacity-0 shadow-soft transition group-hover:opacity-100 sm:block">
        {t('float.label')}
      </span>
    </motion.a>
  );
}
