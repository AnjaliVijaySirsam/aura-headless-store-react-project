import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Undo2, Redo2, Braces, Monitor, Smartphone, ArrowUp, ArrowDown,
  Plus, ExternalLink, Check, Eye, EyeOff, Copy, Trash2, Edit3,
} from 'lucide-react';
import { useBuilder, type AddableSectionType } from '../context/BuilderContext';
import { MAX_TEMPLATES_PER_TYPE, type PageType } from '../types/schema';
import { SectionRenderer } from '../components/sections/SectionRenderer';
import { SectionInspector } from '../components/builder/SectionInspector';
import { JsonSchemaModal } from '../components/builder/JsonSchemaModal';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

type MobileTab = 'outline' | 'canvas' | 'inspector';

export default function BuilderPage() {
  const { state, dispatch, activeTemplate, publishSchema, canUndo, canRedo } = useBuilder();
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [isJsonOpen, setIsJsonOpen] = useState(false);
  const [justPublished, setJustPublished] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('canvas');
  const [newSectionType, setNewSectionType] = useState<AddableSectionType>('BESTSELLER_CAROUSEL');

  const pageType = state.activePageType;
  const templates = state.present.templates[pageType] ?? [];
  const sections = activeTemplate.sections;
  const atLimit = templates.length >= MAX_TEMPLATES_PER_TYPE;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) dispatch({ type: 'REDO' });
        else dispatch({ type: 'UNDO' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dispatch]);

  const handlePublish = () => {
    publishSchema();
    setJustPublished(true);
    setTimeout(() => setJustPublished(false), 2000);
  };

  const handleCreateTemplate = () => {
    if (atLimit) return;
    const name = window.prompt(`New ${pageType} template name:`, `${pageType.charAt(0).toUpperCase() + pageType.slice(1)} Template ${templates.length + 1}`);
    if (name !== null) {
      dispatch({ type: 'CREATE_TEMPLATE', pageType, name });
    }
  };

  const handleRenameTemplate = () => {
    const name = window.prompt('Rename template:', activeTemplate.name);
    if (name && name.trim()) {
      dispatch({ type: 'RENAME_TEMPLATE', pageType, templateId: activeTemplate.id, name });
    }
  };

  return (
    <div className="flex h-screen flex-col bg-slate-100">
      <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-700 bg-slate-900 px-3 text-white sm:px-4">
        <div className="flex items-center gap-3">
          <span className="rounded-[4px] bg-emerald-500/15 px-2 py-1 font-mono text-xs font-semibold text-emerald-400">
            Aura Studio Builder
          </span>
          <div className="hidden items-center rounded-[4px] border border-slate-700 bg-slate-800 p-0.5 sm:flex">
            {(['home', 'collection', 'product'] as PageType[]).map((pt) => (
              <button
                key={pt}
                type="button"
                onClick={() => dispatch({ type: 'SET_PAGE_TYPE', pageType: pt })}
                className={`rounded-[3px] px-2.5 py-1 text-[11px] font-semibold capitalize ${
                  pageType === pt ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                {pt}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden items-center rounded-[4px] border border-slate-700 bg-slate-800 p-0.5 lg:flex">
          <button type="button" onClick={() => setViewport('desktop')} className={`inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 text-xs font-medium ${viewport === 'desktop' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}><Monitor className="h-3.5 w-3.5" /> Desktop</button>
          <button type="button" onClick={() => setViewport('mobile')} className={`inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 text-xs font-medium ${viewport === 'mobile' ? 'bg-slate-900 text-white' : 'text-slate-400'}`}><Smartphone className="h-3.5 w-3.5" /> 390px</button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button type="button" disabled={!canUndo} onClick={() => dispatch({ type: 'UNDO' })} className="rounded-[4px] border border-slate-700 bg-slate-800 p-1.5 disabled:opacity-40"><Undo2 className="h-4 w-4" /></button>
          <button type="button" disabled={!canRedo} onClick={() => dispatch({ type: 'REDO' })} className="rounded-[4px] border border-slate-700 bg-slate-800 p-1.5 disabled:opacity-40"><Redo2 className="h-4 w-4" /></button>
          <button type="button" onClick={() => setIsJsonOpen(true)} className="inline-flex items-center gap-1 rounded-[4px] border border-slate-700 bg-slate-800 px-2.5 py-1.5 font-mono text-xs"><Braces className="h-3.5 w-3.5" /><span className="hidden sm:inline">JSON</span></button>
          <button type="button" onClick={handlePublish} className="inline-flex items-center gap-1 rounded-[4px] bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400">{justPublished ? <Check className="h-3.5 w-3.5" /> : null}{justPublished ? 'Published' : 'Publish Live'}</button>
          <Link to={pageType === 'collection' ? '/collections' : '/store'} className="inline-flex items-center gap-1 rounded-[4px] border border-slate-600 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-800"><span className="hidden sm:inline">View Store</span><ExternalLink className="h-3.5 w-3.5" /></Link>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-white px-3 py-2 text-xs sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {pageType} Templates ({templates.length}/{MAX_TEMPLATES_PER_TYPE}):
          </span>
          <select
            value={activeTemplate.id}
            onChange={(e) => dispatch({ type: 'SELECT_TEMPLATE', pageType, templateId: e.target.value })}
            className="rounded-[4px] border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-900"
          >
            {templates.map((tpl) => (
              <option key={tpl.id} value={tpl.id}>{tpl.name}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={atLimit}
            onClick={handleCreateTemplate}
            className="inline-flex items-center gap-1 rounded-[4px] bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
          >
            <Plus className="h-3 w-3" /> New Template
          </button>
          <button
            type="button"
            onClick={handleRenameTemplate}
            title="Rename template"
            className="inline-flex items-center gap-1 rounded-[4px] border border-slate-300 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
          >
            <Edit3 className="h-3 w-3" /> Rename
          </button>
          <button
            type="button"
            disabled={atLimit}
            onClick={() => dispatch({ type: 'DUPLICATE_TEMPLATE', pageType, templateId: activeTemplate.id })}
            title="Duplicate template"
            className="inline-flex items-center gap-1 rounded-[4px] border border-slate-300 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            <Copy className="h-3 w-3" /> Duplicate
          </button>
          <button
            type="button"
            disabled={templates.length <= 1}
            onClick={() => dispatch({ type: 'DELETE_TEMPLATE', pageType, templateId: activeTemplate.id })}
            title="Delete template"
            className="inline-flex items-center gap-1 rounded-[4px] border border-red-200 px-2 py-1 text-[11px] font-medium text-red-600 hover:bg-red-50 disabled:opacity-40"
          >
            <Trash2 className="h-3 w-3" /> Delete
          </button>
        </div>
      </div>

      <div className="flex border-b border-slate-300 bg-white lg:hidden">
        {(['outline', 'canvas', 'inspector'] as MobileTab[]).map((tab) => (
          <button key={tab} type="button" onClick={() => setMobileTab(tab)} className={`flex-1 py-2.5 text-xs font-semibold uppercase tracking-wide ${mobileTab === tab ? 'border-b-2 border-slate-900 text-slate-900' : 'text-slate-500'}`}>{tab}</button>
        ))}
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className={`${mobileTab === 'outline' ? 'block' : 'hidden'} w-full overflow-y-auto border-r border-slate-300 bg-white lg:block lg:w-72 lg:shrink-0`}>
          <div className="space-y-2 border-b border-slate-200 p-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">Add Section</h2>
            <div className="flex gap-1.5">
              <select value={newSectionType} onChange={(e) => setNewSectionType(e.target.value as AddableSectionType)} className="flex-1 rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs">
                <option value="BESTSELLER_CAROUSEL">Bestseller Carousel</option>
                <option value="TRUST_BAR">Trust Badges Bar</option>
                <option value="REVIEWS_SECTION">Customer Reviews</option>
                <option value="NEWSLETTER_BANNER">Newsletter Banner</option>
                <option value="IMAGE_WITH_TEXT">Image with Text</option>
                <option value="IMAGE_CAROUSEL">Image Carousel</option>
                <option value="RICH_TEXT">Rich Text Area</option>
                <option value="SIMPLE_IMAGE">Simple Image</option>
                <option value="PRODUCT_GRID">Product Grid</option>
              </select>
              <button type="button" onClick={() => dispatch({ type: 'ADD_SECTION', sectionType: newSectionType })} className="inline-flex items-center gap-1 rounded-[4px] bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-700"><Plus className="h-3.5 w-3.5" /> Add</button>
            </div>
          </div>
          <ul className="divide-y divide-slate-200">
            {sections.map((section, idx) => (
              <li key={section.id} onClick={() => dispatch({ type: 'SELECT_SECTION', id: section.id })} className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-3 ${state.selectedSectionId === section.id ? 'border-l-2 border-emerald-600 bg-emerald-50' : 'hover:bg-slate-50'}`}>
                <div className="min-w-0">
                  <p className="truncate font-mono text-[11px] font-semibold text-slate-800">{section.type}</p>
                  <p className="truncate text-[11px] text-slate-500">{section.id}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button type="button" disabled={idx === 0} onClick={(e) => { e.stopPropagation(); dispatch({ type: 'REORDER_SECTIONS', fromIndex: idx, toIndex: idx - 1 }); }} className="rounded-[4px] border border-slate-200 p-1 disabled:opacity-30"><ArrowUp className="h-3 w-3" /></button>
                  <button type="button" disabled={idx === sections.length - 1} onClick={(e) => { e.stopPropagation(); dispatch({ type: 'REORDER_SECTIONS', fromIndex: idx, toIndex: idx + 1 }); }} className="rounded-[4px] border border-slate-200 p-1 disabled:opacity-30"><ArrowDown className="h-3 w-3" /></button>
                  <button type="button" onClick={(e) => { e.stopPropagation(); dispatch({ type: 'TOGGLE_VISIBILITY', id: section.id }); }} className={`rounded-[4px] border px-1.5 py-1 ${section.visible ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-300 bg-slate-100 text-slate-500'}`}>
                    {section.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <main className={`${mobileTab === 'canvas' ? 'flex' : 'hidden'} flex-1 justify-center overflow-y-auto bg-slate-200/70 p-4 lg:flex`}>
          <div className={`h-fit min-h-[600px] w-full overflow-hidden rounded-[4px] border border-slate-300 bg-slate-100 shadow-sm transition-all ${viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-6xl'}`}>
            {sections.map((section) => (
              <ErrorBoundary key={section.id} moduleName={`Preview: ${section.type}`}>
                <SectionRenderer section={section} enableUrlSync={false} isMobilePreview={viewport === 'mobile'} isSelected={state.selectedSectionId === section.id} onSelect={(id) => dispatch({ type: 'SELECT_SECTION', id })} />
              </ErrorBoundary>
            ))}
          </div>
        </main>

        <aside className={`${mobileTab === 'inspector' ? 'block' : 'hidden'} w-full overflow-y-auto border-l border-slate-300 bg-white lg:block lg:w-80 lg:shrink-0`}>
          <div className="border-b border-slate-200 px-4 py-3"><h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">Section Inspector</h2></div>
          <SectionInspector />
        </aside>
      </div>

      <JsonSchemaModal isOpen={isJsonOpen} onClose={() => setIsJsonOpen(false)} schema={state.present} />
    </div>
  );
}
