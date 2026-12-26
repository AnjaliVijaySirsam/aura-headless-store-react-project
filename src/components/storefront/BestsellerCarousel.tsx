import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useProducts } from '../../context/ProductsContext';
import type { ProductCategory } from '../../types/schema';
import { ProductCard } from './ProductCard';

interface BestsellerCarouselProps {
  title: string;
  subtitle?: string;
  categoryFilter?: ProductCategory;
  maxItems?: number;
  badgeText?: string;
}

export function BestsellerCarousel({
  title,
  subtitle,
  categoryFilter = 'All',
  maxItems = 10,
  badgeText = 'BESTSELLER',
}: BestsellerCarouselProps) {
  const { products, isLoading } = useProducts();
  const scrollRef = useRef<HTMLDivElement>(null);

  const items = products
    .filter((p) => p.isBestseller && (categoryFilter === 'All' || p.category === categoryFilter))
    .slice(0, maxItems);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">{title}</h2>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
            className="rounded-[4px] border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
            className="rounded-[4px] border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-72 w-[240px] shrink-0 animate-pulse rounded-[4px] border border-slate-200 bg-white sm:w-[270px]" />
          ))}
        </div>
      ) : (
        <div ref={scrollRef} className="no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x">
          {items.map((product) => (
            <div key={product.id} className="w-[240px] shrink-0 snap-start sm:w-[270px]">
              <ProductCard product={product} badgeText={badgeText} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
