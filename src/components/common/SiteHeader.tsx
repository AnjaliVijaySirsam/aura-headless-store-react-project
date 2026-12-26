import { Link } from 'react-router-dom';
import { ShoppingBag, Sliders, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export function SiteHeader() {
  const { totalCount, openDrawer } = useCart();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-300 bg-slate-900 text-white no-print">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-5">
          <Link to="/store" className="font-mono text-sm font-bold tracking-widest uppercase">
            AURA STUDIO
          </Link>
          <nav className="hidden items-center gap-4 text-xs font-medium text-slate-300 md:flex">
            <Link to="/store" className="hover:text-white">Home</Link>
            <Link to="/collections" className="hover:text-white">Collections</Link>
            <Link to="/cart" className="hover:text-white">Cart</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-slate-600 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
          >
            <User className="h-3.5 w-3.5 text-slate-300" />
            <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : 'Login'}</span>
          </Link>
          <Link
            to="/builder"
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-slate-600 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
          >
            <Sliders className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Builder</span>
          </Link>
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-1.5 rounded-[4px] bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Cart ({totalCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
