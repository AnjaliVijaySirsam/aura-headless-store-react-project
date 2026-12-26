import { useMemo, useDeferredValue } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { useProducts, formatCategoryLabel } from '../../context/ProductsContext';
import type { ProductCategory } from '../../types/schema';
import { ProductCard } from './ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

interface ProductCatalogProps {
  title?: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  mobileColumns?: 1 | 2;
  defaultCategory?: ProductCategory;
  maxItems?: number;
  enableUrlSync?: boolean;
  showFilters?: boolean;
  template?: 'default-grid' | 'compact-list' | 'editorial-split';
  isMobilePreview?: boolean;
}

export function ProductCatalog({
  title = 'Explore All Products',
  subtitle,
  columns = 4,
  mobileColumns = 2,
  defaultCategory = 'All',
  maxItems = 24,
  enableUrlSync = true,
  showFilters = true,
  template = 'default-grid',
  isMobilePreview = false,
}: ProductCatalogProps) {
  const { products, collections, isLoading, source, error, refetch } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = enableUrlSync ? (searchParams.get('q') ?? '') : '';
  const category = (enableUrlSync
    ? searchParams.get('category') || defaultCategory
    : defaultCategory) as string;
  const sort = (enableUrlSync
    ? (searchParams.get('sort') as SortOption) || 'featured'
    : 'featured') as SortOption;
  const inStockOnly = enableUrlSync ? searchParams.get('inStock') === 'true' : false;
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  const updateParam = (key: string, value: string | null) => {
    if (!enableUrlSync) return;
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All' || value === 'featured' || value === 'false') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (inStockOnly && !p.inStock) return false;
      if (
        term &&
        !p.name.toLowerCase().includes(term) &&
        !p.sku.toLowerCase().includes(term) &&
        !p.categoryLabel.toLowerCase().includes(term)
      ) {
        return false;
      }
      return true;
    });
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.priceInr - b.priceInr);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.priceInr - a.priceInr);
    else if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, deferredQuery, category, sort, inStockOnly]);

  const visibleProducts = filteredProducts.slice(0, maxItems);
  const baseMobileClass = mobileColumns === 1 ? 'grid-cols-1' : 'grid-cols-2';
  const desktopColsClass =
    columns === 2 ? 'lg:grid-cols-2' : columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';
  const gridClass = isMobilePreview ? baseMobileClass : `${baseMobileClass} sm:grid-cols-2 ${desktopColsClass}`;

  const activeCollectionLabel = category === 'All' ? 'All Collections' : formatCategoryLabel(category);

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-300 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              {category !== 'All' ? activeCollectionLabel : title}
            </h2>
            <span
              className={`rounded-[4px] px-2 py-0.5 font-mono text-[10px] font-semibold ${
                source === 'live-api' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}
            >
              {source === 'live-api' ? 'LIVE API' : 'FALLBACK'}
            </span>
          </div>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
          <p className="mt-1 font-mono text-xs text-slate-500">
            Showing {visibleProducts.length} of {filteredProducts.length} items
            {category !== 'All' && (
              <span> in <strong>{activeCollectionLabel}</strong></span>
            )}
            {isStale && <span className="ml-2 text-emerald-600">Updating…</span>}
          </p>
        </div>

        {enableUrlSync && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="Search products or SKU…"
                className="w-full sm:w-52 rounded-[4px] border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div className="inline-flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" />
              <select
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="rounded-[4px] border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => updateParam('inStock', e.target.checked ? 'true' : null)}
                className="h-3.5 w-3.5 rounded-[2px] border-slate-300"
              />
              In stock only
            </label>
            {error && (
              <button
                type="button"
                onClick={refetch}
                className="inline-flex items-center gap-1 rounded-[4px] border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium hover:bg-slate-50"
              >
                <RefreshCw className="h-3 w-3" /> Retry API
              </button>
            )}
          </div>
        )}
      </div>

      {showFilters && enableUrlSync && (
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => updateParam('category', 'All')}
            className={`shrink-0 rounded-[4px] border px-3 py-1.5 text-xs font-medium ${
              category === 'All'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
            }`}
          >
            All ({products.length})
          </button>
          {collections.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => updateParam('category', col.slug)}
              className={`shrink-0 rounded-[4px] border px-3 py-1.5 text-xs font-medium ${
                category === col.slug
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
              }`}
            >
              {col.label} ({col.count})
            </button>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className={`grid gap-2.5 sm:gap-4 ${gridClass}`}>
          {Array.from({ length: Math.min(8, maxItems) }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-[4px] border border-slate-200 bg-white p-4" />
          ))}
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="rounded-[4px] border border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-700">No products found in this collection.</p>
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="mt-3 rounded-[4px] bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white"
          >
            Show All Collections
          </button>
        </div>
      ) : template === 'compact-list' ? (
        <div className="divide-y divide-slate-200 rounded-[4px] border border-slate-300 bg-white">
          {visibleProducts.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-4 p-3 hover:bg-slate-50">
              <div className="flex items-center gap-3">
                <img src={p.imageUrl} alt={p.name} className="h-14 w-14 rounded-[4px] border border-slate-200 object-cover" />
                <div>
                  <Link to={`/product/${p.id}`} state={{ product: p }} className="text-sm font-semibold text-slate-900 hover:underline">
                    {p.name}
                  </Link>
                  <p className="font-mono text-[11px] text-slate-500">{p.categoryLabel} • {p.sku}</p>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-slate-900">₹{p.priceInr.toLocaleString('en-IN')}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={`grid gap-2.5 sm:gap-4 ${gridClass}`}>
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
