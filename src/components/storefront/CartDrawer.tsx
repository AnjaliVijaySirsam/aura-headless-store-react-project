import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2, AlertTriangle, Truck, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../data/mockProducts';

const FREE_SHIPPING_THRESHOLD = 4999;

export function CartDrawer() {
  const { optimisticItems, isDrawerOpen, isPending, error, subtotal, closeDrawer, clearError, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') closeDrawer(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const gst = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gst;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]" onClick={closeDrawer} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" className="relative z-10 flex h-full w-full flex-col border-l border-slate-300 bg-white shadow-xl sm:max-w-md">
        <div className="flex items-center justify-between border-b border-slate-300 bg-slate-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <h2 className="text-sm font-bold tracking-wide uppercase">Studio Cart</h2>
            {isPending && <span className="rounded-[4px] bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">Syncing…</span>}
          </div>
          <button type="button" onClick={closeDrawer} className="rounded-[4px] p-1 text-slate-300 hover:bg-slate-800 hover:text-white"><X className="h-5 w-5" /></button>
        </div>

        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <Truck className="h-4 w-4 text-emerald-600" />
            {remaining === 0 ? <span>Free Express Shipping unlocked!</span> : <span>Add <strong className="font-mono">{formatINR(remaining)}</strong> more for Free Express Shipping</span>}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-[4px] bg-slate-200"><div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${progressPct}%` }} /></div>
        </div>

        {error && (
          <div role="alert" className="mx-5 mt-4 flex items-start justify-between gap-2 rounded-[4px] border border-red-300 bg-red-50 px-3 py-2.5 text-xs text-red-700">
            <div className="flex items-start gap-2"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" /><span>⚠ {error}</span></div>
            <button type="button" onClick={clearError}><X className="h-3.5 w-3.5" /></button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {optimisticItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-500"><p className="text-sm font-medium">Your studio cart is empty.</p></div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {optimisticItems.map((item) => (
                <li key={item.product.id} className="flex gap-3 py-4">
                  <img src={item.product.imageUrl} alt={item.product.name} className="h-16 w-16 shrink-0 rounded-[4px] border border-slate-200 object-cover" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-900">{item.product.name}</p>
                        <p className="font-mono text-[10px] text-slate-500">{item.product.sku}</p>
                      </div>
                      <button type="button" onClick={() => removeItem(item.product.id)} className="text-slate-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-[4px] border border-slate-300">
                        <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="flex h-8 w-8 items-center justify-center hover:bg-slate-100"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center font-mono text-xs font-semibold">{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="flex h-8 w-8 items-center justify-center hover:bg-slate-100"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <span className="font-mono text-xs font-bold">{formatINR(item.product.priceInr * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-300 bg-slate-50 px-5 py-4">
          <div className="space-y-1.5 font-mono text-xs text-slate-600">
            <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-slate-900">{formatINR(subtotal)}</span></div>
            <div className="flex justify-between"><span>Estimated GST (18%)</span><span>{formatINR(gst)}</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900"><span>Total</span><span>{formatINR(grandTotal)}</span></div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link to="/cart" onClick={closeDrawer} className="flex items-center justify-center rounded-[4px] border border-slate-900 bg-white px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100">View Cart</Link>
            <button type="button" disabled={optimisticItems.length === 0} onClick={() => { closeDrawer(); navigate('/checkout'); }} className="flex items-center justify-center gap-1 rounded-[4px] bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:bg-slate-300">
              Checkout <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </div>,
    document.body
  );
}
