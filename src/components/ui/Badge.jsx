import { useStore } from '../../context/StoreContext';

/** Shows "Out of Stock" first, otherwise the product's badge (Bestseller / New). */
export default function Badge({ product, className = '' }) {
  const { t } = useStore();
  const type = !product.inStock ? 'outOfStock' : product.badge;
  if (!type) return null;

  const styles = {
    bestseller: 'bg-jc-gradient text-white',
    new: 'bg-white text-jpurple ring-1 ring-jpurple/20',
    outOfStock: 'bg-plum/80 text-white',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide shadow-sm ${styles[type]} ${className}`}
    >
      {t(`badge.${type}`)}
    </span>
  );
}
