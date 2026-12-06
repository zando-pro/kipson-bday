import { Minus, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function QtyStepper({ value, onChange, min = 1, max = 99, small = false }) {
  const { t } = useStore();
  const btn = `grid place-items-center rounded-full text-plum transition hover:bg-lavender disabled:opacity-30 ${
    small ? 'h-7 w-7' : 'h-10 w-10'
  }`;
  return (
    <div className="inline-flex items-center rounded-full border border-jpurple/15 bg-white p-0.5">
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={t('cart.decrease')}
      >
        <Minus className={small ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      </button>
      <span className={`text-center font-semibold tabular-nums ${small ? 'w-6 text-sm' : 'w-9'}`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={t('cart.increase')}
      >
        <Plus className={small ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      </button>
    </div>
  );
}
