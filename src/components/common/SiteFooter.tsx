import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Mail, MapPin } from 'lucide-react';
import { useProducts } from '../../context/ProductsContext';

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { collections } = useProducts();

  return (
    <footer className="border-t border-slate-700 bg-slate-900 text-slate-300 no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link to="/store" className="font-mono text-sm font-bold tracking-widest text-white uppercase">
              AURA MARKET
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Curated everyday essentials across beauty, fragrances, furniture, and groceries — dynamically powered by a live REST API catalog.
            </p>
            <div className="flex flex-col gap-1.5 pt-1 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-emerald-400" /> Pune &amp; Bengaluru, India</span>
              <span className="inline-flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-emerald-400" /> support@auramarket.in</span>
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">Live Collections</h3>
            <ul className="space-y-2 text-xs">
              {collections.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections?category=${encodeURIComponent(c.slug)}`} className="hover:text-emerald-400">
                    {c.label} ({c.count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">Storefront &amp; Builder</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/store" className="hover:text-emerald-400">Home</Link></li>
              <li><Link to="/collections" className="hover:text-emerald-400">All Collections</Link></li>
              <li><Link to="/cart" className="hover:text-emerald-400">Cart</Link></li>
              <li><Link to="/checkout" className="hover:text-emerald-400">Checkout</Link></li>
              <li><Link to="/builder" className="text-emerald-400 hover:text-emerald-300">Visual Page Builder &rarr;</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">Guarantees</h3>
            <div className="space-y-2 rounded-[4px] border border-slate-700 bg-slate-800/60 p-3 text-xs">
              <div className="flex items-start gap-2"><Truck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><div><p className="font-semibold text-white">Free Express Shipping</p><p className="text-[11px] text-slate-400">On orders above ₹4,999</p></div></div>
              <div className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><div><p className="font-semibold text-white">14-Day Easy Returns</p><p className="text-[11px] text-slate-400">GST tax invoicing included</p></div></div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-[11px] text-slate-500 sm:flex-row">
          <p className="font-mono">&copy; {year} Aura Market. All rights reserved.</p>
          <p className="font-mono">Currency: INR (₹) &middot; Built with React 19 + TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
