import { AnimatePresence, motion } from 'framer-motion';

export const inputCls = (hasError) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-plum placeholder:text-plum/40 outline-none transition focus:ring-4 ${
    hasError
      ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-100'
      : 'border-jpurple/15 focus:border-jpurple focus:ring-jpurple/15'
  }`;

/** Label + input + friendly error message. */
export default function Field({ label, htmlFor, error, hint, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-plum">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="err"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            id={`${htmlFor}-error`}
            role="alert"
            className="mt-1.5 text-xs font-medium text-rose-500"
          >
            {error}
          </motion.p>
        ) : (
          hint && <p className="mt-1.5 text-xs text-plum/50">{hint}</p>
        )}
      </AnimatePresence>
    </div>
  );
}
