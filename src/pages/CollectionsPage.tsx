import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Columns } from 'lucide-react';
import { SiteHeader } from '../components/common/SiteHeader';
import { SiteFooter } from '../components/common/SiteFooter';
import { ProductCatalog } from '../components/storefront/ProductCatalog';
import { BestsellerCarousel } from '../components/storefront/BestsellerCarousel';
import { useProducts } from '../context/ProductsContext';
import { loadPublishedSchema } from '../context/BuilderContext';

export default function CollectionsPage() {
  const { collections } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';
  const schema = loadPublishedSchema();
  const [template, setTemplate] = useState<'default-grid' | 'compact-list' | 'editorial-split'>(
    schema.theme?.collectionTemplate ?? 'default-grid'
  );

  const selectCollection = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'All') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <SiteHeader />
      <div className="border-b border-slate-300 bg-slate-900 px-4 py-10 text-white sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">Live API Collections</p>
            <h1 className="mt-2 text-3xl font-bold">
              {activeCategory === 'All'
                ? 'All Collections'
                : collections.find((c) => c.slug === activeCategory)?.label || 'Collection'}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Collections are dynamically categorized from the live DummyJSON API. Click any collection card below to filter matching products.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-[4px] border border-slate-700 bg-slate-800 p-1">
            <button
              type="button"
              onClick={() => setTemplate('default-grid')}
              className={`inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 text-xs font-medium ${template === 'default-grid' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Grid
            </button>
            <button
              type="button"
              onClick={() => setTemplate('compact-list')}
              className={`inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 text-xs font-medium ${template === 'compact-list' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}
            >
              <List className="h-3.5 w-3.5" /> List
            </button>
            <button
              type="button"
              onClick={() => setTemplate('editorial-split')}
              className={`inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 text-xs font-medium ${template === 'editorial-split' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300'}`}
            >
              <Columns className="h-3.5 w-3.5" /> Editorial
            </button>
          </div>
        </div>
      </div>

      {collections.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">Browse by Collection</h2>
            {activeCategory !== 'All' && (
              <button
                type="button"
                onClick={() => selectCollection('All')}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                Reset to All
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {collections.map((col) => {
              const selected = activeCategory === col.slug;
              return (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => selectCollection(col.slug)}
                  className={`group overflow-hidden rounded-[4px] border text-left transition-all ${
                    selected ? 'border-emerald-500 ring-2 ring-emerald-500' : 'border-slate-300 bg-white hover:border-slate-500'
                  }`}
                >
                  <div className="h-24 overflow-hidden bg-slate-200">
                    <img src={col.imageUrl} alt={col.label} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="bg-white p-2.5">
                    <p className="truncate text-xs font-bold text-slate-900">{col.label}</p>
                    <p className="font-mono text-[10px] text-slate-500">{col.count} products</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {template === 'editorial-split' && (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 overflow-hidden rounded-[4px] border border-slate-300 bg-white md:grid-cols-2">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
              alt="Curated Collection"
              className="h-56 w-full object-cover md:h-full"
            />
            <div className="flex flex-col justify-center p-6">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-600">Editorial Template</span>
              <h3 className="mt-2 text-xl font-bold text-slate-900">Handpicked Favorites Across Every Category</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Switch between Grid, List, and Editorial collection templates right here or inside the Visual Page Builder Theme Settings.
              </p>
              <Link to="/builder" className="mt-4 inline-flex w-fit rounded-[4px] bg-slate-900 px-4 py-2 text-xs font-semibold text-white">
                Customize Template
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 border-y border-slate-200 bg-white">
        <BestsellerCarousel
          title="Trending in This Collection"
          categoryFilter={activeCategory}
          badgeText="TOP PICK"
          maxItems={8}
        />
      </div>

      <ProductCatalog
        title="Full Collection"
        columns={4}
        maxItems={60}
        enableUrlSync
        template={template}
      />
      <SiteFooter />
    </div>
  );
}
