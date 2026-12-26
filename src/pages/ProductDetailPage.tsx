import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Star, ArrowLeft, Plus, Minus, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { SiteHeader } from '../components/common/SiteHeader';
import { SiteFooter } from '../components/common/SiteFooter';
import { useProducts } from '../context/ProductsContext';
import { formatINR } from '../data/mockProducts';
import { useCart } from '../context/CartContext';
import { BestsellerCarousel } from '../components/storefront/BestsellerCarousel';
import type { Product } from '../types/store';

interface LocationState {
  product?: Product;
}

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const location = useLocation();
  const stateProduct = (location.state as LocationState | null)?.product;
  const { products } = useProducts();

  const product =
    (stateProduct && stateProduct.id === productId ? stateProduct : undefined) ??
    products.find((p) => p.id === productId) ??
    products[0];

  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <div className="min-h-screen bg-slate-100">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Link to="/collections" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Collections
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 rounded-[4px] border border-slate-300 bg-white p-6 md:grid-cols-2 md:p-8">
          <div className="overflow-hidden rounded-[4px] border border-slate-200 bg-slate-900">
            <img src={product.imageUrl} alt={product.name} className="h-80 w-full object-cover md:h-[420px]" />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="rounded-[4px] bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">{product.category}</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-700">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">{product.name}</h1>
            <p className="mt-2 font-mono text-2xl font-bold text-slate-900">{formatINR(product.priceInr)}</p>
            <p className="mt-1 font-mono text-xs text-slate-500">SKU: {product.sku} • {product.specs}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{product.description}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
              <div className="inline-flex items-center rounded-[4px] border border-slate-300 bg-white">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-10 w-10 items-center justify-center hover:bg-slate-100"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center font-mono text-sm font-semibold">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(5, q + 1))} className="flex h-10 w-10 items-center justify-center hover:bg-slate-100"><Plus className="h-4 w-4" /></button>
              </div>
              <button type="button" disabled={!product.inStock} onClick={() => addToCart(product, qty)} className="flex flex-1 items-center justify-center gap-2 rounded-[4px] bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:bg-slate-300">
                <ShoppingBag className="h-4 w-4" />
                {product.inStock ? `Add to Cart — ${formatINR(product.priceInr * qty)}` : 'Out of Stock'}
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 rounded-[4px] border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-emerald-600" /> Free Shipping ₹4,999+</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> 2-Year Warranty</div>
            </div>
          </div>
        </div>
      </main>

      <div className="border-t border-slate-200 bg-white">
        <BestsellerCarousel title="You May Also Like" subtitle={`More top-rated ${product.category.toLowerCase()} for your setup.`} categoryFilter={product.category} maxItems={8} badgeText="RELATED" />
      </div>
      <SiteFooter />
    </div>
  );
}
