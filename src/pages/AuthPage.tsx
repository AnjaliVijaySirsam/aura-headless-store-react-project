import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { LogIn, UserPlus, AlertCircle, ShieldCheck } from 'lucide-react';
import { SiteHeader } from '../components/common/SiteHeader';
import { SiteFooter } from '../components/common/SiteFooter';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { user, isLoading, error, loginWithEmail, signupWithEmail, loginWithOAuth, logout, clearError } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/store';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok =
      mode === 'login'
        ? await loginWithEmail(email, password)
        : await signupWithEmail(name, email, password);
    if (ok) {
      navigate(redirectTo, { replace: true });
    }
  };

  if (user) {
    return (
      <div className="min-h-screen bg-slate-100">
        <SiteHeader />
        <main className="mx-auto max-w-lg px-4 py-16">
          <div className="rounded-[4px] border border-slate-300 bg-white p-8 text-center">
            <ShieldCheck className="mx-auto h-10 w-10 text-emerald-600" />
            <h1 className="mt-3 text-xl font-bold text-slate-900">Signed in as {user.name}</h1>
            <p className="mt-1 font-mono text-xs text-slate-500">{user.email}</p>
            <p className="mt-2 inline-block rounded-[4px] bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-slate-600">
              Provider: {user.provider}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link to="/store" className="rounded-[4px] bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800">
                Go to Store
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-[4px] border border-red-300 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
              >
                Sign Out
              </button>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <SiteHeader />
      <main className="mx-auto max-w-md px-4 py-12">
        <div className="rounded-[4px] border border-slate-300 bg-white p-6 sm:p-8">
          <div className="mb-6 flex rounded-[4px] border border-slate-300 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => { setMode('login'); clearError(); }}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-[3px] py-2 text-xs font-semibold ${
                mode === 'login' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              <LogIn className="h-3.5 w-3.5" /> Login
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); clearError(); }}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-[3px] py-2 text-xs font-semibold ${
                mode === 'signup' ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              <UserPlus className="h-3.5 w-3.5" /> Sign Up
            </button>
          </div>

          <h1 className="text-lg font-bold text-slate-900">
            {mode === 'login' ? 'Welcome back to Aura Studio' : 'Create your Studio Account'}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Demo OAuth &amp; local account authentication persisted in localStorage.
          </p>

          {error && (
            <div role="alert" className="mt-4 flex items-center gap-2 rounded-[4px] border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              disabled={isLoading}
              onClick={async () => { await loginWithOAuth('google'); navigate(redirectTo, { replace: true }); }}
              className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            >
              Continue with Google (OAuth Demo)
            </button>
            <button
              type="button"
              disabled={isLoading}
              onClick={async () => { await loginWithOAuth('github'); navigate(redirectTo, { replace: true }); }}
              className="flex w-full items-center justify-center gap-2 rounded-[4px] border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              Continue with GitHub (OAuth Demo)
            </button>
          </div>

          <div className="my-5 flex items-center gap-3 text-[11px] text-slate-400">
            <div className="h-px flex-1 bg-slate-200" />
            <span>OR WITH EMAIL</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Anjali Kapse"
                  className="w-full rounded-[4px] border border-slate-300 px-3 py-2 text-xs focus:border-slate-900 focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="w-full rounded-[4px] border border-slate-300 px-3 py-2 text-xs focus:border-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full rounded-[4px] border border-slate-300 px-3 py-2 text-xs focus:border-slate-900 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-[4px] bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
            >
              {isLoading ? 'Authenticating…' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
