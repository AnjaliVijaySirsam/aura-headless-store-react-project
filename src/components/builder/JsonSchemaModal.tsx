import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Copy, Check } from 'lucide-react';
import type { StorefrontSchema } from '../../types/schema';

interface JsonSchemaModalProps { isOpen: boolean; onClose: () => void; schema: StorefrontSchema; }

export function JsonSchemaModal({ isOpen, onClose, schema }: JsonSchemaModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  const formatted = JSON.stringify(schema, null, 2);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-[1px]" onClick={onClose} aria-hidden="true" />
      <div role="dialog" aria-modal="true" className="relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col rounded-[4px] border border-slate-300 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-300 bg-slate-900 px-4 py-3 text-white">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wide">Storefront JSON Schema</h2>
          <div className="flex items-center gap-2">
            <button type="button" onClick={async () => { await navigator.clipboard.writeText(formatted); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="inline-flex items-center gap-1.5 rounded-[4px] bg-emerald-500 px-2.5 py-1 text-xs font-semibold text-slate-950 hover:bg-emerald-400">
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? 'Copied' : 'Copy JSON'}
            </button>
            <button type="button" onClick={onClose} className="rounded-[4px] p-1 text-slate-300 hover:bg-slate-800 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
        </div>
        <pre className="flex-1 overflow-auto bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300">{formatted}</pre>
      </div>
    </div>,
    document.body
  );
}
