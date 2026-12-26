import { SiteFooter } from '../components/common/SiteFooter';
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Printer, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/mockProducts';
import type { OrderReceipt, PaymentDetails, PaymentMethod, ShippingDetails } from '../types/store';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const [shipping, setShipping] = useState<ShippingDetails>({
    fullName: '', email: '', phone: '', address: '', city: '', state: 'Maharashtra', pinCode: '', gstin: '',
  });
  const [method, setMethod] = useState<PaymentMethod>('UPI');
  const [upiId, setUpiId] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [bankName, setBankName] = useState('HDFC Bank');

  useEffect(() => { headingRef.current?.focus(); }, [step, receipt]);

  const gst = Math.round(subtotal * 0.18);
  const shippingFee = subtotal > 4999 || subtotal === 0 ? 0 : 250;
  const grandTotal = subtotal + gst + shippingFee;

  if (receipt) {
    return (
      <div className="min-h-screen bg-slate-100 px-4 py-10">
        <div className="mx-auto max-w-2xl rounded-[4px] border border-slate-300 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3 text-emerald-600"><CheckCircle2 className="h-7 w-7" /><h1 ref={headingRef} tabIndex={-1} className="text-xl font-bold text-slate-900">Order Confirmed</h1></div>
          <p className="mt-2 font-mono text-xs text-slate-500">Reference: <strong className="text-slate-900">{receipt.orderId}</strong></p>
          <div className="mt-6 space-y-1 border-t border-slate-200 pt-4 font-mono text-xs">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(receipt.subtotal)}</span></div>
            <div className="flex justify-between"><span>GST (18%)</span><span>{formatINR(receipt.gst)}</span></div>
            <div className="flex justify-between border-t border-slate-300 pt-2 text-sm font-bold"><span>Grand Total</span><span>{formatINR(receipt.grandTotal)}</span></div>
          </div>
          <div className="no-print mt-6 flex gap-3">
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-[4px] border border-slate-900 px-4 py-2 text-xs font-semibold"><Printer className="h-4 w-4" /> Print Invoice</button>
            <Link to="/store" className="rounded-[4px] bg-slate-900 px-4 py-2 text-xs font-semibold text-white">Back to Store</Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
        <div className="w-full max-w-md rounded-[4px] border border-slate-300 bg-white p-8 text-center">
          <h1 className="text-lg font-bold">Your cart is empty</h1>
          <Link to="/store" className="mt-5 inline-flex items-center gap-1.5 rounded-[4px] bg-slate-900 px-4 py-2 text-xs font-semibold text-white"><ArrowLeft className="h-3.5 w-3.5" /> Return to Store</Link>
        </div>
      </div>
    );
  }

  const handleAuthorize = async () => {
    setIsAuthorizing(true);
    await new Promise((r) => setTimeout(r, 650));
    const payment: PaymentDetails = { method, upiId: method === 'UPI' ? upiId : undefined, cardLast4: method === 'CARD' ? cardLast4 : undefined, bankName: method === 'NETBANKING' ? bankName : undefined };
    setReceipt({ orderId: `AURA-${Math.floor(100000 + Math.random() * 900000)}`, timestamp: new Date().toISOString(), items, shipping, payment, subtotal, gst, shippingFee, grandTotal });
    clearCart();
    setIsAuthorizing(false);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-300 bg-slate-900 px-4 py-3 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-mono text-sm font-bold uppercase tracking-widest">AURA PAYMENT</span>
          <Link to="/cart" className="text-xs text-slate-300 hover:text-white">&larr; Back to Cart</Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-3">
        <div className="rounded-[4px] border border-slate-300 bg-white p-6 lg:col-span-2">
          {formError && <div className="mb-4 rounded-[4px] border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{formError}</div>}
          {step === 1 && (
            <div className="space-y-4">
              <h1 ref={headingRef} tabIndex={-1} className="text-base font-bold">01. Dispatch Address</h1>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input placeholder="Full Name *" value={shipping.fullName} onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })} className="rounded-[4px] border border-slate-300 px-3 py-2 text-xs" />
                <input placeholder="Email *" value={shipping.email} onChange={(e) => setShipping({ ...shipping, email: e.target.value })} className="rounded-[4px] border border-slate-300 px-3 py-2 text-xs" />
                <input placeholder="10-digit Mobile *" value={shipping.phone} onChange={(e) => setShipping({ ...shipping, phone: e.target.value })} className="rounded-[4px] border border-slate-300 px-3 py-2 text-xs" />
                <input placeholder="6-digit PIN *" value={shipping.pinCode} onChange={(e) => setShipping({ ...shipping, pinCode: e.target.value })} className="rounded-[4px] border border-slate-300 px-3 py-2 text-xs" />
              </div>
              <input placeholder="Street / Studio Address *" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-3 py-2 text-xs" />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input placeholder="City *" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} className="rounded-[4px] border border-slate-300 px-3 py-2 text-xs" />
                <input placeholder="State *" value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })} className="rounded-[4px] border border-slate-300 px-3 py-2 text-xs" />
              </div>
              <button type="button" onClick={() => { if (!shipping.fullName || !shipping.email) { setFormError('Please enter name and email.'); return; } setFormError(null); setStep(2); }} className="rounded-[4px] bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white">Continue to Payment</button>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <h1 ref={headingRef} tabIndex={-1} className="text-base font-bold">02. Payment Method</h1>
              <div className="flex gap-2">
                {(['UPI', 'CARD', 'NETBANKING'] as PaymentMethod[]).map((m) => (
                  <button key={m} type="button" onClick={() => setMethod(m)} className={`rounded-[4px] border px-3 py-2 text-xs font-semibold ${method === m ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white'}`}>{m}</button>
                ))}
              </div>
              {method === 'UPI' && <input placeholder="UPI ID (e.g. anjali@okaxis)" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full rounded-[4px] border border-slate-300 px-3 py-2 font-mono text-xs" />}
              {method === 'CARD' && <input placeholder="Last 4 digits (e.g. 4242)" maxLength={4} value={cardLast4} onChange={(e) => setCardLast4(e.target.value)} className="w-full rounded-[4px] border border-slate-300 px-3 py-2 font-mono text-xs" />}
              {method === 'NETBANKING' && <select value={bankName} onChange={(e) => setBankName(e.target.value)} className="w-full rounded-[4px] border border-slate-300 px-3 py-2 text-xs"><option>HDFC Bank</option><option>ICICI Bank</option><option>SBI</option></select>}
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="rounded-[4px] border border-slate-300 px-4 py-2 text-xs font-semibold">Back</button>
                <button type="button" onClick={() => setStep(3)} className="rounded-[4px] bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white">Review Order</button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <h1 ref={headingRef} tabIndex={-1} className="text-base font-bold">03. Review &amp; Commit</h1>
              <button type="button" disabled={isAuthorizing} onClick={handleAuthorize} className="w-full rounded-[4px] bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400">{isAuthorizing ? 'Authorizing Payment…' : `Authorize ${formatINR(grandTotal)}`}</button>
            </div>
          )}
        </div>
        <aside className="h-fit rounded-[4px] border border-slate-300 bg-white p-5">
          <h2 className="border-b border-slate-200 pb-3 text-xs font-bold uppercase tracking-wider text-slate-600">Hardware Manifest</h2>
          <div className="mt-3 space-y-1.5 font-mono text-xs">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
            <div className="flex justify-between"><span>GST (18%)</span><span>{formatINR(gst)}</span></div>
            <div className="flex justify-between"><span>Courier</span><span>{shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span></div>
            <div className="flex justify-between border-t border-slate-300 pt-2 text-sm font-bold"><span>Total</span><span>{formatINR(grandTotal)}</span></div>
          </div>
        </aside>
      </div>
      <SiteFooter />
    </div>
  );
}
