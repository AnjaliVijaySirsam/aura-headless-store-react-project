import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus } from 'lucide-react';
import type { Product } from '../../types/store';
import { formatINR } from '../../data/mockProducts';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
  badgeText?: string;
}

export const ProductCard = memo(function ProductCard({ product, badgeText }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col rounded-[4px] border border-slate-300 bg-white transition-colors hover:border-slate-500">
      <Link
        to={`/product/${product.id}`}
        state={{ product }}
        className="relative block h-36 sm:h-44 overflow-hidden rounded-t-[4px] bg-slate-900"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {badgeText && (
          <span className="absolute top-2 left-2 rounded-[4px] bg-emerald-500 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-950">
            {badgeText}
          </span>
        )}
        <span
          className={`absolute top-2 right-2 rounded-[4px] px-2 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-sm ${
            product.inStock
              ? 'bg-slate-900/75 text-emerald-300 border border-emerald-500/40'
              : 'bg-slate-900/75 text-red-300 border border-red-500/40'
          }`}
        >
          {product.inStock ? 'IN STOCK' : 'OUT'}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-slate-500">{product.sku}</span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-slate-700">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          state={{ product }}
          className="mt-1.5 text-xs sm:text-sm font-semibold leading-snug text-slate-900 hover:underline"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-xs text-slate-500">{product.specs}</p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 mt-3">
          <span className="font-mono text-xs sm:text-sm font-bold text-slate-900">{formatINR(product.priceInr)}</span>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-1 rounded-[4px] bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-700 disabled:bg-slate-300 disabled:text-slate-500"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>
    </article>
  );
});
