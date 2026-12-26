import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { SiteHeader } from '../components/common/SiteHeader';
import { SiteFooter } from '../components/common/SiteFooter';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-[4px] border border-slate-300 bg-white p-8 text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600">
            Error 404
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Page not found</h1>
          <p className="mt-2 text-xs text-slate-500">
            The route you requested does not exist or has been moved.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/store"
              className="inline-flex items-center gap-1.5 rounded-[4px] bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Store
            </Link>
            <Link
              to="/collections"
              className="rounded-[4px] border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Collections
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
