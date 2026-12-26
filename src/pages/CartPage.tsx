import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { SiteHeader } from '../components/common/SiteHeader';
import { SiteFooter } from '../components/common/SiteFooter';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/mockProducts';
import { BestsellerCarousel } from '../components/storefront/BestsellerCarousel';

export default function CartPage() {
  const { optimisticItems, subtotal, updateQuantity, removeItem } = useCart();
  const gst = Math.round(subtotal * 0.18);
  const shippingFee = subtotal > 4999 || subtotal === 0 ? 0 : 250;
  const grandTotal = subtotal + gst + shippingFee;

  return (
    <div className="min-h-screen bg-slate-100">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Your Studio Cart</h1>

        {optimisticItems.length === 0 ? (
          <div className="mt-6 rounded-[4px] border border-slate-300 bg-white p-12 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm font-medium text-slate-700">Your cart is currently empty.</p>
            <Link to="/collections" className="mt-4 inline-flex rounded-[4px] bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white">Browse Collections</Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-[4px] border border-slate-300 bg-white lg:col-span-2">
              <ul className="divide-y divide-slate-200">
                {optimisticItems.map((item) => (
                  <li key={item.product.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <img src={item.product.imageUrl} alt={item.product.name} className="h-20 w-20 shrink-0 rounded-[4px] border border-slate-200 object-cover" />
                      <div>
                        <Link to={`/product/${item.product.id}`} className="text-sm font-semibold text-slate-900 hover:underline">{item.product.name}</Link>
                        <p className="font-mono text-xs text-slate-500">{item.product.sku}</p>
                        <p className="mt-1 font-mono text-xs font-semibold">{formatINR(item.product.priceInr)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="inline-flex items-center rounded-[4px] border border-slate-300">
                        <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="flex h-8 w-8 items-center justify-center hover:bg-slate-100"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center font-mono text-xs font-semibold">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="flex h-8 w-8 items-center justify-center hover:bg-slate-100"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <span className="w-24 text-right font-mono text-sm font-bold">{formatINR(item.product.priceInr * item.quantity)}</span>
                      <button type="button" onClick={() => removeItem(item.product.id)} className="text-slate-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="h-fit rounded-[4px] border border-slate-300 bg-white p-5">
              <h2 className="border-b border-slate-200 pb-3 text-xs font-bold uppercase tracking-wider text-slate-600">Order Summary</h2>
              <div className="mt-3 space-y-2 font-mono text-xs">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
                <div className="flex justify-between"><span>GST (18%)</span><span>{formatINR(gst)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span></div>
                <div className="flex justify-between border-t border-slate-300 pt-2 text-sm font-bold"><span>Total</span><span>{formatINR(grandTotal)}</span></div>
              </div>
              <Link to="/checkout" className="mt-5 flex w-full items-center justify-center gap-2 rounded-[4px] bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
                Proceed to Payment <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        )}
      </main>

      <div className="mt-8 border-t border-slate-200 bg-white">
        <BestsellerCarousel title="Complete Your Studio Setup" maxItems={8} badgeText="RECOMMENDED" />
      </div>
      <SiteFooter />
    </div>
  );
}
