import { useState } from 'react';
import { Monitor, Smartphone, Trash2, Copy, Type, Palette, Layout, Sliders } from 'lucide-react';
import { useBuilder } from '../../context/BuilderContext';
import { useProducts } from '../../context/ProductsContext';

type InspectorTab = 'content' | 'typography' | 'colors' | 'mobile' | 'theme';

export function SectionInspector() {
  const { state, dispatch, activeTemplate } = useBuilder();
  const { collections } = useProducts();
  const [tab, setTab] = useState<InspectorTab>('content');
  const section = activeTemplate.sections.find((s) => s.id === state.selectedSectionId);
  const theme = state.present.theme;

  const updateProps = (props: Record<string, unknown>) =>
    section && dispatch({ type: 'UPDATE_SECTION_PROPS', id: section.id, props });
  const updateTypo = (typography: Record<string, unknown>) =>
    section && dispatch({ type: 'UPDATE_TYPOGRAPHY', id: section.id, typography });
  const updateColors = (colors: Record<string, unknown>) =>
    section && dispatch({ type: 'UPDATE_COLORS', id: section.id, colors });
  const updateSpacing = (spacing: Record<string, unknown>) =>
    section && dispatch({ type: 'UPDATE_SPACING', id: section.id, spacing });
  const updateMobile = (mobile: Record<string, unknown>) =>
    section && dispatch({ type: 'UPDATE_MOBILE_SETTINGS', id: section.id, mobile });
  const updateTheme = (patch: Record<string, unknown>) =>
    dispatch({ type: 'UPDATE_THEME', theme: patch });

  const tabs: Array<{ id: InspectorTab; label: string; icon: typeof Sliders }> = [
    { id: 'content', label: 'Content', icon: Sliders },
    { id: 'typography', label: 'Type', icon: Type },
    { id: 'colors', label: 'Color', icon: Palette },
    { id: 'mobile', label: 'Mobile', icon: Smartphone },
    { id: 'theme', label: 'Theme', icon: Layout },
  ];

  return (
    <div className="space-y-4 p-4">
      <div className="grid grid-cols-5 gap-1 rounded-[4px] border border-slate-300 bg-slate-100 p-0.5">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              title={t.label}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-[3px] py-1.5 text-[9px] font-semibold uppercase ${
                active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab === 'theme' ? (
        <div className="space-y-3 rounded-[4px] border border-slate-200 bg-slate-50 p-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Global Theme Settings</h3>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium">Primary Color</label>
              <input type="color" value={theme.primaryColor} onChange={(e) => updateTheme({ primaryColor: e.target.value })} className="h-8 w-full rounded-[4px] border border-slate-300" />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium">Accent Color</label>
              <input type="color" value={theme.accentColor} onChange={(e) => updateTheme({ accentColor: e.target.value })} className="h-8 w-full rounded-[4px] border border-slate-300" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium">Default Collection Template</label>
            <select
              value={theme.collectionTemplate}
              onChange={(e) => updateTheme({ collectionTemplate: e.target.value })}
              className="w-full rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs"
            >
              <option value="default-grid">Default Grid</option>
              <option value="compact-list">Compact List</option>
              <option value="editorial-split">Editorial Split</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium">Default Product Template</label>
            <select
              value={theme.productTemplate}
              onChange={(e) => updateTheme({ productTemplate: e.target.value })}
              className="w-full rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs"
            >
              <option value="classic">Classic</option>
              <option value="gallery-wide">Gallery Wide</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium">Global Font Family</label>
            <select value={theme.fontFamily} onChange={(e) => updateTheme({ fontFamily: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs">
              <option value="sans">Sans Serif</option>
              <option value="serif">Serif</option>
              <option value="mono">Monospace</option>
            </select>
          </div>
        </div>
      ) : !section ? (
        <div className="p-4 text-xs text-slate-500">Select a section to customize its settings.</div>
      ) : (
        <>
          <div className="flex items-start justify-between border-b border-slate-200 pb-3">
            <div>
              <span className="inline-block rounded-[4px] bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700">{section.type}</span>
              <p className="mt-1 font-mono text-[11px] text-slate-500">{section.id}</p>
            </div>
            <div className="flex gap-1.5">
              <button type="button" title="Duplicate section" onClick={() => dispatch({ type: 'DUPLICATE_SECTION', id: section.id })} className="rounded-[4px] border border-slate-300 p-1.5 text-slate-700 hover:bg-slate-100"><Copy className="h-3.5 w-3.5" /></button>
              <button type="button" title="Remove section" onClick={() => dispatch({ type: 'REMOVE_SECTION', id: section.id })} className="rounded-[4px] border border-red-200 p-1.5 text-red-600 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>

          {tab === 'typography' && (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium">Font Family</label>
                <select value={section.typography.fontFamily} onChange={(e) => updateTypo({ fontFamily: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
                  <option value="sans">Sans Serif</option>
                  <option value="serif">Serif</option>
                  <option value="mono">Monospace</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Heading Size</label>
                <select value={section.typography.headingSize} onChange={(e) => updateTypo({ headingSize: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
                  <option value="sm">Small</option>
                  <option value="md">Medium</option>
                  <option value="lg">Large</option>
                  <option value="xl">Extra Large</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Text Case (Transform)</label>
                <select value={section.typography.textTransform} onChange={(e) => updateTypo({ textTransform: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
                  <option value="none">Normal</option>
                  <option value="uppercase">UPPERCASE</option>
                  <option value="lowercase">lowercase</option>
                  <option value="capitalize">Capitalize</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">Text Alignment</label>
                <div className="grid grid-cols-3 gap-1">
                  {(['left', 'center', 'right'] as const).map((align) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => updateTypo({ textAlign: align })}
                      className={`rounded-[4px] border py-1.5 text-xs font-medium capitalize ${section.typography.textAlign === align ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-700'}`}
                    >
                      {align}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'colors' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div><label className="mb-1 block text-[11px] font-medium">Background</label><input type="color" value={section.colors.bgColor} onChange={(e) => updateColors({ bgColor: e.target.value })} className="h-8 w-full rounded-[4px] border border-slate-300" /></div>
                <div><label className="mb-1 block text-[11px] font-medium">Text Color</label><input type="color" value={section.colors.textColor} onChange={(e) => updateColors({ textColor: e.target.value })} className="h-8 w-full rounded-[4px] border border-slate-300" /></div>
                <div><label className="mb-1 block text-[11px] font-medium">Button Bg</label><input type="color" value={section.colors.buttonBgColor} onChange={(e) => updateColors({ buttonBgColor: e.target.value })} className="h-8 w-full rounded-[4px] border border-slate-300" /></div>
                <div><label className="mb-1 block text-[11px] font-medium">Button Text</label><input type="color" value={section.colors.buttonTextColor} onChange={(e) => updateColors({ buttonTextColor: e.target.value })} className="h-8 w-full rounded-[4px] border border-slate-300" /></div>
              </div>
              <div className="border-t border-slate-200 pt-3 space-y-2">
                <label className="block text-[11px] font-medium">Padding Top ({section.spacing.paddingTop}px)</label>
                <input type="range" min={0} max={96} step={4} value={section.spacing.paddingTop} onChange={(e) => updateSpacing({ paddingTop: Number(e.target.value) })} className="w-full" />
                <label className="block text-[11px] font-medium">Padding Bottom ({section.spacing.paddingBottom}px)</label>
                <input type="range" min={0} max={96} step={4} value={section.spacing.paddingBottom} onChange={(e) => updateSpacing({ paddingBottom: Number(e.target.value) })} className="w-full" />
                <label className="block text-[11px] font-medium">Border Radius</label>
                <select value={section.spacing.borderRadius} onChange={(e) => updateSpacing({ borderRadius: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs">
                  <option value="none">None (0px)</option>
                  <option value="sm">Small (4px)</option>
                  <option value="md">Medium (8px)</option>
                  <option value="lg">Large (12px)</option>
                  <option value="full">Rounded (16px)</option>
                </select>
                <label className="block text-[11px] font-medium">Max Width</label>
                <select value={section.spacing.maxWidth} onChange={(e) => updateSpacing({ maxWidth: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs">
                  <option value="sm">Narrow (768px)</option>
                  <option value="md">Medium (1024px)</option>
                  <option value="lg">Large (1152px)</option>
                  <option value="xl">Wide (1280px)</option>
                  <option value="full">Full Width</option>
                </select>
              </div>
            </div>
          )}

          {tab === 'mobile' && (
            <div className="space-y-3 rounded-[4px] border border-emerald-200 bg-emerald-50/50 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800"><Monitor className="h-3.5 w-3.5" /> Mobile Overrides (390px)</div>
              <label className="flex cursor-pointer items-center justify-between text-xs font-medium"><span>Hide on Mobile</span><input type="checkbox" checked={section.mobile.hideOnMobile} onChange={(e) => updateMobile({ hideOnMobile: e.target.checked })} /></label>
              <div><label className="mb-1 block text-xs font-medium">Mobile Padding Y ({section.mobile.paddingY}px)</label><input type="range" min={8} max={64} step={4} value={section.mobile.paddingY} onChange={(e) => updateMobile({ paddingY: Number(e.target.value) })} className="w-full accent-emerald-600" /></div>
              <div><label className="mb-1 block text-xs font-medium">Mobile Align</label><select value={section.mobile.textAlign} onChange={(e) => updateMobile({ textAlign: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs"><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></div>
              {section.type === 'PRODUCT_GRID' && (
                <div><label className="mb-1 block text-xs font-medium">Mobile Columns</label><select value={section.mobile.columns ?? 2} onChange={(e) => updateMobile({ columns: Number(e.target.value) as 1 | 2 })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2 py-1.5 text-xs"><option value={1}>1 Column</option><option value={2}>2 Columns</option></select></div>
              )}
              {section.type === 'IMAGE_WITH_TEXT' && (
                <label className="flex cursor-pointer items-center justify-between text-xs font-medium"><span>Stack Vertically</span><input type="checkbox" checked={section.mobile.stackVertical !== false} onChange={(e) => updateMobile({ stackVertical: e.target.checked })} /></label>
              )}
            </div>
          )}

          {tab === 'content' && (
            <div className="space-y-3">
              {section.type === 'ANNOUNCEMENT_BAR' && (
                <div><label className="mb-1 block text-xs font-medium">Banner Text</label><input type="text" value={section.props.text} onChange={(e) => updateProps({ text: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
              )}
              {section.type === 'HERO' && (
                <>
                  <div><label className="mb-1 block text-xs font-medium">Badge</label><input type="text" value={section.props.badge} onChange={(e) => updateProps({ badge: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Heading</label><input type="text" value={section.props.heading} onChange={(e) => updateProps({ heading: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Subheading</label><textarea rows={3} value={section.props.subheading} onChange={(e) => updateProps({ subheading: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Button Text</label><input type="text" value={section.props.ctaText} onChange={(e) => updateProps({ ctaText: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Background Image URL</label><input type="url" value={section.props.imageUrl} onChange={(e) => updateProps({ imageUrl: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Image Overlay ({section.props.overlayOpacity}%)</label><input type="range" min={10} max={90} value={section.props.overlayOpacity} onChange={(e) => updateProps({ overlayOpacity: Number(e.target.value) })} className="w-full" /></div>
                </>
              )}
              {(section.type === 'PRODUCT_GRID' || section.type === 'BESTSELLER_CAROUSEL') && (
                <>
                  <div><label className="mb-1 block text-xs font-medium">Title</label><input type="text" value={section.props.title} onChange={(e) => updateProps({ title: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">Collection Filter</label>
                    <select value={section.props.categoryFilter} onChange={(e) => updateProps({ categoryFilter: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2.5 py-1.5 text-xs">
                      <option value="All">All Collections</option>
                      {collections.map((c) => <option key={c.slug} value={c.slug}>{c.label} ({c.count})</option>)}
                    </select>
                  </div>
                  <div><label className="mb-1 block text-xs font-medium">Max Items ({section.props.maxItems})</label><input type="range" min={4} max={24} step={2} value={section.props.maxItems} onChange={(e) => updateProps({ maxItems: Number(e.target.value) })} className="w-full" /></div>
                </>
              )}
              {section.type === 'IMAGE_WITH_TEXT' && (
                <>
                  <div><label className="mb-1 block text-xs font-medium">Eyebrow</label><input type="text" value={section.props.eyebrow} onChange={(e) => updateProps({ eyebrow: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Heading</label><input type="text" value={section.props.heading} onChange={(e) => updateProps({ heading: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Body</label><textarea rows={3} value={section.props.body} onChange={(e) => updateProps({ body: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Image URL</label><input type="url" value={section.props.imageUrl} onChange={(e) => updateProps({ imageUrl: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Image Position</label><select value={section.props.imagePosition} onChange={(e) => updateProps({ imagePosition: e.target.value })} className="w-full rounded-[4px] border border-slate-300 bg-white px-2.5 py-1.5 text-xs"><option value="left">Left</option><option value="right">Right</option></select></div>
                </>
              )}
              {section.type === 'IMAGE_CAROUSEL' && (
                <>
                  <div><label className="mb-1 block text-xs font-medium">Title</label><input type="text" value={section.props.title} onChange={(e) => updateProps({ title: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Height ({section.props.heightPx}px)</label><input type="range" min={220} max={520} step={20} value={section.props.heightPx} onChange={(e) => updateProps({ heightPx: Number(e.target.value) })} className="w-full" /></div>
                </>
              )}
              {section.type === 'REVIEWS_SECTION' && (
                <div><label className="mb-1 block text-xs font-medium">Heading</label><input type="text" value={section.props.heading} onChange={(e) => updateProps({ heading: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
              )}
              {section.type === 'NEWSLETTER_BANNER' && (
                <>
                  <div><label className="mb-1 block text-xs font-medium">Heading</label><input type="text" value={section.props.heading} onChange={(e) => updateProps({ heading: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Button Text</label><input type="text" value={section.props.buttonText} onChange={(e) => updateProps({ buttonText: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                </>
              )}
              {section.type === 'RICH_TEXT' && (
                <>
                  <div><label className="mb-1 block text-xs font-medium">Heading</label><input type="text" value={section.props.heading} onChange={(e) => updateProps({ heading: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Body</label><textarea rows={4} value={section.props.body} onChange={(e) => updateProps({ body: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                </>
              )}
              {section.type === 'SIMPLE_IMAGE' && (
                <>
                  <div><label className="mb-1 block text-xs font-medium">Image URL</label><input type="url" value={section.props.imageUrl} onChange={(e) => updateProps({ imageUrl: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                  <div><label className="mb-1 block text-xs font-medium">Caption</label><input type="text" value={section.props.caption} onChange={(e) => updateProps({ caption: e.target.value })} className="w-full rounded-[4px] border border-slate-300 px-2.5 py-1.5 text-xs" /></div>
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
