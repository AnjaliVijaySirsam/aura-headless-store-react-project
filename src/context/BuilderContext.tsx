import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useState,
  type ReactNode,
} from 'react';
import {
  MAX_TEMPLATES_PER_TYPE,
  defaultColors,
  defaultMobileSettings,
  defaultSpacing,
  defaultThemeSettings,
  defaultTypography,
  initialSchema,
  type ColorSettings,
  type MobileSectionSettings,
  type PageSection,
  type PageTemplate,
  type PageType,
  type SpacingSettings,
  type StorefrontSchema,
  type ThemeSettings,
  type TypographySettings,
} from '../types/schema';

export const PUBLISHED_SCHEMA_KEY = 'aura_published_schema_v9';

export interface BuilderState {
  past: StorefrontSchema[];
  present: StorefrontSchema;
  future: StorefrontSchema[];
  selectedSectionId: string | null;
  activePageType: PageType;
}

export type AddableSectionType =
  | 'BESTSELLER_CAROUSEL'
  | 'TRUST_BAR'
  | 'REVIEWS_SECTION'
  | 'NEWSLETTER_BANNER'
  | 'PRODUCT_GRID'
  | 'IMAGE_WITH_TEXT'
  | 'IMAGE_CAROUSEL'
  | 'RICH_TEXT'
  | 'SIMPLE_IMAGE';

export type BuilderAction =
  | { type: 'SET_PAGE_TYPE'; pageType: PageType }
  | { type: 'SELECT_TEMPLATE'; pageType: PageType; templateId: string }
  | { type: 'CREATE_TEMPLATE'; pageType: PageType; name: string }
  | { type: 'RENAME_TEMPLATE'; pageType: PageType; templateId: string; name: string }
  | { type: 'DUPLICATE_TEMPLATE'; pageType: PageType; templateId: string }
  | { type: 'DELETE_TEMPLATE'; pageType: PageType; templateId: string }
  | { type: 'SELECT_SECTION'; id: string | null }
  | { type: 'UPDATE_SECTION_PROPS'; id: string; props: Record<string, unknown> }
  | { type: 'UPDATE_TYPOGRAPHY'; id: string; typography: Partial<TypographySettings> }
  | { type: 'UPDATE_COLORS'; id: string; colors: Partial<ColorSettings> }
  | { type: 'UPDATE_SPACING'; id: string; spacing: Partial<SpacingSettings> }
  | { type: 'UPDATE_MOBILE_SETTINGS'; id: string; mobile: Partial<MobileSectionSettings> }
  | { type: 'UPDATE_THEME'; theme: Partial<ThemeSettings> }
  | { type: 'TOGGLE_VISIBILITY'; id: string }
  | { type: 'REORDER_SECTIONS'; fromIndex: number; toIndex: number }
  | { type: 'ADD_SECTION'; sectionType: AddableSectionType }
  | { type: 'DUPLICATE_SECTION'; id: string }
  | { type: 'REMOVE_SECTION'; id: string }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'RESET_SCHEMA'; schema: StorefrontSchema };

function createSectionTemplate(sectionType: AddableSectionType): PageSection {
  const id = `sec-${sectionType.toLowerCase()}-${Date.now()}`;
  const base = {
    id,
    visible: true,
    typography: { ...defaultTypography },
    colors: { ...defaultColors },
    spacing: { ...defaultSpacing },
    mobile: { ...defaultMobileSettings },
  };

  switch (sectionType) {
    case 'BESTSELLER_CAROUSEL':
      return {
        ...base,
        type: 'BESTSELLER_CAROUSEL',
        props: {
          title: 'Bestselling Picks',
          subtitle: 'Top-rated essentials from our live catalog.',
          categoryFilter: 'All',
          maxItems: 10,
          badgeText: 'BESTSELLER',
        },
      };
    case 'TRUST_BAR':
      return {
        ...base,
        type: 'TRUST_BAR',
        props: {
          bgColor: '#ffffff',
          items: [
            { id: 't1', title: 'Free Express Delivery', subtitle: 'On orders above ₹4,999' },
            { id: 't2', title: 'Verified Quality', subtitle: 'Curated live API stock' },
            { id: 't3', title: '14-Day Easy Returns', subtitle: 'Doorstep pickup' },
            { id: 't4', title: 'GST Tax Invoicing', subtitle: 'Instant digital receipts' },
          ],
        },
      };
    case 'REVIEWS_SECTION':
      return {
        ...base,
        type: 'REVIEWS_SECTION',
        props: {
          heading: 'Customer Reviews',
          subheading: 'Verified feedback from shoppers.',
          bgColor: '#f8fafc',
          reviews: [
            { id: 'r1', author: 'Rohan Deshmukh', role: 'Verified Buyer', quote: 'Clean design and fast delivery across India.', rating: 5 },
            { id: 'r2', author: 'Priya Menon', role: 'Verified Buyer', quote: 'Love browsing the live collections with instant filters.', rating: 5 },
            { id: 'r3', author: 'Kabir Sharma', role: 'Verified Buyer', quote: 'Great packaging and easy GST invoice downloads.', rating: 4 },
          ],
        },
      };
    case 'NEWSLETTER_BANNER':
      return {
        ...base,
        type: 'NEWSLETTER_BANNER',
        colors: { bgColor: '#0f172a', textColor: '#ffffff', accentColor: '#10b981', buttonBgColor: '#10b981', buttonTextColor: '#020617' },
        props: {
          heading: 'Get New Arrivals & Deals',
          subheading: 'Join shoppers receiving early-access drops and seasonal offers.',
          buttonText: 'Subscribe',
          placeholder: 'you@example.com',
          bgColor: '#0f172a',
        },
      };
    case 'PRODUCT_GRID':
      return {
        ...base,
        type: 'PRODUCT_GRID',
        props: {
          title: 'Featured Collection Grid',
          subtitle: 'Synced live from the API catalog.',
          columns: 4,
          categoryFilter: 'All',
          maxItems: 8,
          showSearch: true,
          showFilters: true,
        },
      };
    case 'IMAGE_WITH_TEXT':
      return {
        ...base,
        type: 'IMAGE_WITH_TEXT',
        props: {
          eyebrow: 'NEW ARRIVALS',
          heading: 'Curated Modern Living',
          body: 'Highlight a featured collection, seasonal promotion, or brand story with split imagery and text.',
          ctaText: 'Shop Now',
          ctaLink: '/collections',
          imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85',
          imagePosition: 'left',
          bgColor: '#ffffff',
        },
      };
    case 'IMAGE_CAROUSEL':
      return {
        ...base,
        type: 'IMAGE_CAROUSEL',
        props: {
          title: 'Lifestyle Lookbook',
          heightPx: 360,
          showDots: true,
          slides: [
            {
              id: `slide-${Date.now()}-1`,
              title: 'Beauty & Self-Care',
              subtitle: 'Skincare and everyday cosmetics',
              imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=85',
              ctaText: 'Explore Beauty',
              ctaLink: '/collections?category=beauty',
            },
            {
              id: `slide-${Date.now()}-2`,
              title: 'Signature Fragrances',
              subtitle: 'Curated scents for every occasion',
              imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1400&q=85',
              ctaText: 'Explore Fragrances',
              ctaLink: '/collections?category=fragrances',
            },
          ],
        },
      };
    case 'RICH_TEXT':
      return {
        ...base,
        type: 'RICH_TEXT',
        typography: { ...defaultTypography, textAlign: 'center' },
        props: {
          heading: 'Thoughtfully Curated Essentials',
          body: 'Use this flexible text block for brand messaging, shipping announcements, return policies, or promotional copy.',
          textAlign: 'center',
          bgColor: '#f8fafc',
        },
      };
    case 'SIMPLE_IMAGE':
      return {
        ...base,
        type: 'SIMPLE_IMAGE',
        props: {
          imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85',
          altText: 'Lifestyle storefront showcase',
          caption: 'Explore our latest seasonal arrivals across all live collections.',
          aspectRatio: '16/9',
        },
      };
  }
}

function getActiveTemplate(schema: StorefrontSchema, pageType: PageType): PageTemplate {
  const list = schema.templates[pageType] ?? [];
  const activeId = schema.activeTemplateIds[pageType];
  return list.find((t) => t.id === activeId) ?? list[0] ?? {
    id: `tpl-${pageType}-default`,
    name: `Default ${pageType}`,
    pageType,
    sections: schema.sections,
  };
}

function updateActiveSections(
  state: BuilderState,
  updater: (sections: PageSection[]) => PageSection[]
): BuilderState {
  const pageType = state.activePageType;
  const activeTpl = getActiveTemplate(state.present, pageType);
  const nextSections = updater(activeTpl.sections);
  const nextTemplates: Record<PageType, PageTemplate[]> = {
    ...state.present.templates,
    [pageType]: state.present.templates[pageType].map((tpl) =>
      tpl.id === activeTpl.id ? { ...tpl, sections: nextSections } : tpl
    ),
  };
  return pushHistory(state, {
    ...state.present,
    sections: pageType === 'home' ? nextSections : state.present.sections,
    templates: nextTemplates,
  });
}

function pushHistory(state: BuilderState, nextPresent: StorefrontSchema): BuilderState {
  return {
    ...state,
    past: [...state.past, state.present].slice(-40),
    present: { ...nextPresent, updatedAt: new Date().toISOString() },
    future: [],
  };
}

export function builderReducer(state: BuilderState, action: BuilderAction): BuilderState {
  switch (action.type) {
    case 'SET_PAGE_TYPE': {
      const tpl = getActiveTemplate(state.present, action.pageType);
      return {
        ...state,
        activePageType: action.pageType,
        selectedSectionId: tpl.sections[0]?.id ?? null,
      };
    }

    case 'SELECT_TEMPLATE': {
      const list = state.present.templates[action.pageType];
      const target = list.find((t) => t.id === action.templateId);
      if (!target) return state;
      const nextPresent: StorefrontSchema = {
        ...state.present,
        activeTemplateIds: {
          ...state.present.activeTemplateIds,
          [action.pageType]: target.id,
        },
        sections: action.pageType === 'home' ? target.sections : state.present.sections,
      };
      return {
        ...pushHistory(state, nextPresent),
        activePageType: action.pageType,
        selectedSectionId: target.sections[0]?.id ?? null,
      };
    }

    case 'CREATE_TEMPLATE': {
      const list = state.present.templates[action.pageType];
      if (list.length >= MAX_TEMPLATES_PER_TYPE) return state;
      const trimmed = action.name.trim() || `${action.pageType.toUpperCase()} Template ${list.length + 1}`;
      const id = `tpl-${action.pageType}-${Date.now()}`;
      const baseSections: PageSection[] = [createSectionTemplate('RICH_TEXT')];
      const newTemplate: PageTemplate = {
        id,
        name: trimmed,
        pageType: action.pageType,
        sections: baseSections,
      };
      const nextPresent: StorefrontSchema = {
        ...state.present,
        templates: {
          ...state.present.templates,
          [action.pageType]: [...list, newTemplate],
        },
        activeTemplateIds: {
          ...state.present.activeTemplateIds,
          [action.pageType]: id,
        },
        sections: action.pageType === 'home' ? baseSections : state.present.sections,
      };
      return {
        ...pushHistory(state, nextPresent),
        activePageType: action.pageType,
        selectedSectionId: baseSections[0]?.id ?? null,
      };
    }

    case 'RENAME_TEMPLATE': {
      const trimmed = action.name.trim();
      if (!trimmed) return state;
      const list = state.present.templates[action.pageType].map((t) =>
        t.id === action.templateId ? { ...t, name: trimmed } : t
      );
      return pushHistory(state, {
        ...state.present,
        templates: {
          ...state.present.templates,
          [action.pageType]: list,
        },
      });
    }

    case 'DUPLICATE_TEMPLATE': {
      const list = state.present.templates[action.pageType];
      if (list.length >= MAX_TEMPLATES_PER_TYPE) return state;
      const source = list.find((t) => t.id === action.templateId);
      if (!source) return state;
      const id = `tpl-${action.pageType}-${Date.now()}`;
      const clone: PageTemplate = {
        id,
        name: `${source.name} (Copy)`,
        pageType: action.pageType,
        sections: structuredClone(source.sections),
      };
      const nextPresent: StorefrontSchema = {
        ...state.present,
        templates: {
          ...state.present.templates,
          [action.pageType]: [...list, clone],
        },
        activeTemplateIds: {
          ...state.present.activeTemplateIds,
          [action.pageType]: id,
        },
        sections: action.pageType === 'home' ? clone.sections : state.present.sections,
      };
      return {
        ...pushHistory(state, nextPresent),
        activePageType: action.pageType,
        selectedSectionId: clone.sections[0]?.id ?? null,
      };
    }

    case 'DELETE_TEMPLATE': {
      const list = state.present.templates[action.pageType];
      if (list.length <= 1) return state;
      const remaining = list.filter((t) => t.id !== action.templateId);
      const nextActiveId =
        state.present.activeTemplateIds[action.pageType] === action.templateId
          ? remaining[0].id
          : state.present.activeTemplateIds[action.pageType];
      const activeTpl = remaining.find((t) => t.id === nextActiveId) ?? remaining[0];
      const nextPresent: StorefrontSchema = {
        ...state.present,
        templates: {
          ...state.present.templates,
          [action.pageType]: remaining,
        },
        activeTemplateIds: {
          ...state.present.activeTemplateIds,
          [action.pageType]: activeTpl.id,
        },
        sections: action.pageType === 'home' ? activeTpl.sections : state.present.sections,
      };
      return {
        ...pushHistory(state, nextPresent),
        selectedSectionId:
          state.activePageType === action.pageType
            ? activeTpl.sections[0]?.id ?? null
            : state.selectedSectionId,
      };
    }

    case 'SELECT_SECTION':
      return { ...state, selectedSectionId: action.id };

    case 'UPDATE_SECTION_PROPS':
      return updateActiveSections(state, (sections) =>
        sections.map((section): PageSection =>
          section.id === action.id
            ? ({ ...section, props: { ...section.props, ...action.props } } as PageSection)
            : section
        )
      );

    case 'UPDATE_TYPOGRAPHY':
      return updateActiveSections(state, (sections) =>
        sections.map((section): PageSection =>
          section.id === action.id
            ? ({ ...section, typography: { ...section.typography, ...action.typography } } as PageSection)
            : section
        )
      );

    case 'UPDATE_COLORS':
      return updateActiveSections(state, (sections) =>
        sections.map((section): PageSection =>
          section.id === action.id
            ? ({ ...section, colors: { ...section.colors, ...action.colors } } as PageSection)
            : section
        )
      );

    case 'UPDATE_SPACING':
      return updateActiveSections(state, (sections) =>
        sections.map((section): PageSection =>
          section.id === action.id
            ? ({ ...section, spacing: { ...section.spacing, ...action.spacing } } as PageSection)
            : section
        )
      );

    case 'UPDATE_MOBILE_SETTINGS':
      return updateActiveSections(state, (sections) =>
        sections.map((section): PageSection =>
          section.id === action.id
            ? ({ ...section, mobile: { ...section.mobile, ...action.mobile } } as PageSection)
            : section
        )
      );

    case 'UPDATE_THEME':
      return pushHistory(state, {
        ...state.present,
        theme: { ...state.present.theme, ...action.theme },
      });

    case 'TOGGLE_VISIBILITY':
      return updateActiveSections(state, (sections) =>
        sections.map((section) =>
          section.id === action.id ? { ...section, visible: !section.visible } : section
        )
      );

    case 'REORDER_SECTIONS': {
      const { fromIndex, toIndex } = action;
      const activeTpl = getActiveTemplate(state.present, state.activePageType);
      const len = activeTpl.sections.length;
      if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= len || toIndex >= len) return state;
      return updateActiveSections(state, (sections) => {
        const next = [...sections];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return next;
      });
    }

    case 'ADD_SECTION': {
      const newSection = createSectionTemplate(action.sectionType);
      const next = updateActiveSections(state, (sections) => [...sections, newSection]);
      return { ...next, selectedSectionId: newSection.id };
    }

    case 'DUPLICATE_SECTION': {
      const activeTpl = getActiveTemplate(state.present, state.activePageType);
      const idx = activeTpl.sections.findIndex((s) => s.id === action.id);
      if (idx === -1) return state;
      const source = activeTpl.sections[idx];
      const clone: PageSection = {
        ...structuredClone(source),
        id: `${source.id}-copy-${Date.now()}`,
      };
      const next = updateActiveSections(state, (sections) => {
        const copy = [...sections];
        copy.splice(idx + 1, 0, clone);
        return copy;
      });
      return { ...next, selectedSectionId: clone.id };
    }

    case 'REMOVE_SECTION': {
      const next = updateActiveSections(state, (sections) =>
        sections.filter((s) => s.id !== action.id)
      );
      const remaining = getActiveTemplate(next.present, state.activePageType).sections;
      return {
        ...next,
        selectedSectionId:
          state.selectedSectionId === action.id ? remaining[0]?.id ?? null : state.selectedSectionId,
      };
    }

    case 'UNDO': {
      if (state.past.length === 0) return state;
      return {
        ...state,
        past: state.past.slice(0, -1),
        present: state.past[state.past.length - 1],
        future: [state.present, ...state.future],
      };
    }

    case 'REDO': {
      if (state.future.length === 0) return state;
      return {
        ...state,
        past: [...state.past, state.present],
        present: state.future[0],
        future: state.future.slice(1),
      };
    }

    case 'RESET_SCHEMA':
      return {
        past: [],
        present: action.schema,
        future: [],
        activePageType: 'home',
        selectedSectionId: action.schema.sections[0]?.id ?? null,
      };

    default:
      return state;
  }
}

export function loadPublishedSchema(): StorefrontSchema {
  try {
    const raw = localStorage.getItem(PUBLISHED_SCHEMA_KEY);
    if (!raw) return initialSchema;
    const parsed = JSON.parse(raw) as StorefrontSchema;
    if (Array.isArray(parsed.sections)) {
      return {
        ...initialSchema,
        ...parsed,
        theme: { ...defaultThemeSettings, ...(parsed.theme ?? {}) },
        templates: parsed.templates ?? initialSchema.templates,
        activeTemplateIds: parsed.activeTemplateIds ?? initialSchema.activeTemplateIds,
      };
    }
  } catch {
    // ignore
  }
  return initialSchema;
}

interface BuilderContextValue {
  state: BuilderState;
  dispatch: React.Dispatch<BuilderAction>;
  activeTemplate: PageTemplate;
  publishSchema: () => void;
  publishedAt: string | null;
  canUndo: boolean;
  canRedo: boolean;
}

const BuilderContext = createContext<BuilderContextValue | null>(null);

export function BuilderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(builderReducer, undefined, () => {
    const loaded = loadPublishedSchema();
    const firstHome = getActiveTemplate(loaded, 'home');
    return {
      past: [],
      present: loaded,
      future: [],
      activePageType: 'home' as PageType,
      selectedSectionId: firstHome.sections[0]?.id ?? null,
    };
  });
  const [publishedAt, setPublishedAt] = useState<string | null>(null);

  const activeTemplate = getActiveTemplate(state.present, state.activePageType);

  const publishSchema = useCallback(() => {
    const stamped: StorefrontSchema = { ...state.present, updatedAt: new Date().toISOString() };
    localStorage.setItem(PUBLISHED_SCHEMA_KEY, JSON.stringify(stamped));
    setPublishedAt(stamped.updatedAt);
  }, [state.present]);

  return (
    <BuilderContext.Provider
      value={{
        state,
        dispatch,
        activeTemplate,
        publishSchema,
        publishedAt,
        canUndo: state.past.length > 0,
        canRedo: state.future.length > 0,
      }}
    >
      {children}
    </BuilderContext.Provider>
  );
}

export function useBuilder(): BuilderContextValue {
  const ctx = useContext(BuilderContext);
  if (!ctx) throw new Error('useBuilder must be used within BuilderProvider');
  return ctx;
}
