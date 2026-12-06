import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-10 max-w-2xl ${alignCls}`}
    >
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-jpurple/80">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight text-jpurple sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-plum/70">{subtitle}</p>}
    </motion.div>
  );
}
