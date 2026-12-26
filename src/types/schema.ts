
export type PageType = 'home' | 'collection' | 'product';

export const MAX_TEMPLATES_PER_TYPE = 10;

export interface PageTemplate {
  id: string;
  name: string;
  pageType: PageType;
  sections: PageSection[];
}

export type ProductCategory = string;

export interface TypographySettings {
  fontFamily: 'sans' | 'serif' | 'mono';
  headingSize: 'sm' | 'md' | 'lg' | 'xl';
  bodySize: 'xs' | 'sm' | 'base' | 'lg';
  textTransform: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  fontWeight: 'normal' | 'medium' | 'semibold' | 'bold';
  letterSpacing: 'tight' | 'normal' | 'wide' | 'widest';
  textAlign: 'left' | 'center' | 'right';
}

export interface ColorSettings {
  bgColor: string;
  textColor: string;
  accentColor: string;
  buttonBgColor: string;
  buttonTextColor: string;
}

export interface SpacingSettings {
  paddingTop: number;
  paddingBottom: number;
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
  maxWidth: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export interface MobileSectionSettings {
  paddingY: number;
  textAlign: 'left' | 'center' | 'right';
  hideOnMobile: boolean;
  stackVertical?: boolean;
  columns?: 1 | 2;
  fontSize?: 'sm' | 'base' | 'lg';
}

export interface ThemeSettings {
  primaryColor: string;
  accentColor: string;
  pageBgColor: string;
  surfaceColor: string;
  textColor: string;
  fontFamily: 'sans' | 'serif' | 'mono';
  headingTransform: 'none' | 'uppercase' | 'capitalize';
  borderRadius: 'none' | 'sm' | 'md' | 'lg';
  collectionTemplate: 'default-grid' | 'compact-list' | 'editorial-split';
  productTemplate: 'classic' | 'gallery-wide' | 'minimal';
}

export interface BaseSection {
  id: string;
  visible: boolean;
  mobile: MobileSectionSettings;
  typography: TypographySettings;
  colors: ColorSettings;
  spacing: SpacingSettings;
}

export interface AnnouncementBarSection extends BaseSection {
  type: 'ANNOUNCEMENT_BAR';
  props: {
    text: string;
    bgColor: string;
    textColor: string;
  };
}

export interface HeroSection extends BaseSection {
  type: 'HERO';
  props: {
    badge: string;
    heading: string;
    subheading: string;
    ctaText: string;
    ctaLink: string;
    imageUrl: string;
    overlayOpacity: number;
    bgColor: string;
    textColor: string;
  };
}

export interface ProductGridSection extends BaseSection {
  type: 'PRODUCT_GRID';
  props: {
    title: string;
    subtitle: string;
    columns: 2 | 3 | 4;
    categoryFilter: ProductCategory;
    maxItems: number;
    showSearch: boolean;
    showFilters: boolean;
  };
}

export interface BestsellerCarouselSection extends BaseSection {
  type: 'BESTSELLER_CAROUSEL';
  props: {
    title: string;
    subtitle: string;
    categoryFilter: ProductCategory;
    maxItems: number;
    badgeText: string;
  };
}

export interface TrustBarSection extends BaseSection {
  type: 'TRUST_BAR';
  props: {
    bgColor: string;
    items: Array<{ id: string; title: string; subtitle: string }>;
  };
}

export interface ReviewsSection extends BaseSection {
  type: 'REVIEWS_SECTION';
  props: {
    heading: string;
    subheading: string;
    bgColor: string;
    reviews: Array<{ id: string; author: string; role: string; quote: string; rating: number }>;
  };
}

export interface NewsletterSection extends BaseSection {
  type: 'NEWSLETTER_BANNER';
  props: {
    heading: string;
    subheading: string;
    buttonText: string;
    placeholder: string;
    bgColor: string;
  };
}

export interface ImageWithTextSection extends BaseSection {
  type: 'IMAGE_WITH_TEXT';
  props: {
    eyebrow: string;
    heading: string;
    body: string;
    ctaText: string;
    ctaLink: string;
    imageUrl: string;
    imagePosition: 'left' | 'right';
    bgColor: string;
  };
}

export interface CarouselSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface ImageCarouselSection extends BaseSection {
  type: 'IMAGE_CAROUSEL';
  props: {
    title: string;
    heightPx: number;
    showDots: boolean;
    slides: CarouselSlide[];
  };
}

export interface RichTextSection extends BaseSection {
  type: 'RICH_TEXT';
  props: {
    heading: string;
    body: string;
    textAlign: 'left' | 'center' | 'right';
    bgColor: string;
  };
}

export interface SimpleImageSection extends BaseSection {
  type: 'SIMPLE_IMAGE';
  props: {
    imageUrl: string;
    altText: string;
    caption: string;
    aspectRatio: '16/9' | '4/3' | '21/9';
  };
}

export type PageSection =
  | AnnouncementBarSection
  | HeroSection
  | TrustBarSection
  | BestsellerCarouselSection
  | ProductGridSection
  | ImageWithTextSection
  | ImageCarouselSection
  | ReviewsSection
  | NewsletterSection
  | RichTextSection
  | SimpleImageSection;

export interface StorefrontSchema {
  version: string;
  updatedAt: string;
  theme: ThemeSettings;
  sections: PageSection[];
  templates: Record<PageType, PageTemplate[]>;
  activeTemplateIds: Record<PageType, string>;
}

export const defaultThemeSettings: ThemeSettings = {
  primaryColor: '#0f172a',
  accentColor: '#10b981',
  pageBgColor: '#f1f5f9',
  surfaceColor: '#ffffff',
  textColor: '#0f172a',
  fontFamily: 'sans',
  headingTransform: 'none',
  borderRadius: 'sm',
  collectionTemplate: 'default-grid',
  productTemplate: 'classic',
};

export const defaultTypography: TypographySettings = {
  fontFamily: 'sans',
  headingSize: 'md',
  bodySize: 'sm',
  textTransform: 'none',
  fontWeight: 'bold',
  letterSpacing: 'normal',
  textAlign: 'left',
};

export const defaultColors: ColorSettings = {
  bgColor: '#ffffff',
  textColor: '#0f172a',
  accentColor: '#10b981',
  buttonBgColor: '#0f172a',
  buttonTextColor: '#ffffff',
};

export const defaultSpacing: SpacingSettings = {
  paddingTop: 32,
  paddingBottom: 32,
  borderRadius: 'sm',
  maxWidth: 'xl',
};

export const defaultMobileSettings: MobileSectionSettings = {
  paddingY: 20,
  textAlign: 'left',
  hideOnMobile: false,
  stackVertical: true,
  columns: 2,
  fontSize: 'base',
};

export const initialSchema: StorefrontSchema = {
  version: '9.0.0',
  updatedAt: '2026-12-26T00:00:00.000Z',
  theme: defaultThemeSettings,
  sections: [
    {
      id: 'sec-announcement-1',
      type: 'ANNOUNCEMENT_BAR',
      visible: true,
      typography: { ...defaultTypography, fontFamily: 'mono', bodySize: 'xs', textTransform: 'uppercase', letterSpacing: 'wide', textAlign: 'center' },
      colors: { bgColor: '#0f172a', textColor: '#f8fafc', accentColor: '#10b981', buttonBgColor: '#10b981', buttonTextColor: '#0f172a' },
      spacing: { paddingTop: 8, paddingBottom: 8, borderRadius: 'none', maxWidth: 'full' },
      mobile: { ...defaultMobileSettings, paddingY: 8, textAlign: 'center', fontSize: 'sm' },
      props: {
        text: 'Free Express Shipping on Orders Over ₹4,999 • Live Catalog Synced from DummyJSON API',
        bgColor: '#0f172a',
        textColor: '#f8fafc',
      },
    },
    {
      id: 'sec-hero-1',
      type: 'HERO',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'xl', bodySize: 'base', textAlign: 'left' },
      colors: { bgColor: '#0f172a', textColor: '#f8fafc', accentColor: '#10b981', buttonBgColor: '#10b981', buttonTextColor: '#020617' },
      spacing: { paddingTop: 64, paddingBottom: 64, borderRadius: 'none', maxWidth: 'xl' },
      mobile: { ...defaultMobileSettings, paddingY: 36, textAlign: 'left', fontSize: 'base' },
      props: {
        badge: 'AURA LIFESTYLE MARKET',
        heading: 'Curated Essentials for Modern Living.',
        subheading:
          'Discover beauty, fragrances, furniture, and everyday groceries — dynamically categorized and fetched live from our REST API catalog.',
        ctaText: 'Shop All Collections',
        ctaLink: '/collections',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=85',
        overlayOpacity: 55,
        bgColor: '#0f172a',
        textColor: '#f8fafc',
      },
    },
    {
      id: 'sec-trust-1',
      type: 'TRUST_BAR',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'sm', bodySize: 'xs' },
      colors: { ...defaultColors },
      spacing: { paddingTop: 24, paddingBottom: 24, borderRadius: 'sm', maxWidth: 'xl' },
      mobile: { ...defaultMobileSettings, paddingY: 16, textAlign: 'left' },
      props: {
        bgColor: '#ffffff',
        items: [
          { id: 't1', title: 'Free Express Delivery', subtitle: 'On all orders above ₹4,999' },
          { id: 't2', title: 'Verified Quality', subtitle: 'Curated live API inventory' },
          { id: 't3', title: '14-Day Easy Returns', subtitle: 'Hassle-free doorstep pickup' },
          { id: 't4', title: 'GST Tax Invoicing', subtitle: 'Instant digital receipts' },
        ],
      },
    },
    {
      id: 'sec-bestseller-1',
      type: 'BESTSELLER_CAROUSEL',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'md', bodySize: 'xs' },
      colors: { ...defaultColors, bgColor: '#f1f5f9' },
      spacing: { paddingTop: 32, paddingBottom: 32, borderRadius: 'sm', maxWidth: 'xl' },
      mobile: { ...defaultMobileSettings, paddingY: 20, textAlign: 'left' },
      props: {
        title: 'Bestselling Picks',
        subtitle: 'Top-rated products across every live collection.',
        categoryFilter: 'All',
        maxItems: 10,
        badgeText: 'BESTSELLER',
      },
    },
    {
      id: 'sec-img-text-1',
      type: 'IMAGE_WITH_TEXT',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'lg', bodySize: 'sm' },
      colors: { ...defaultColors, bgColor: '#ffffff' },
      spacing: { paddingTop: 40, paddingBottom: 40, borderRadius: 'sm', maxWidth: 'xl' },
      mobile: { ...defaultMobileSettings, paddingY: 24, stackVertical: true },
      props: {
        eyebrow: 'FEATURED COLLECTION',
        heading: 'Modern Home & Furniture',
        body: 'Upgrade your living space with minimalist furniture pieces, warm textures, and thoughtfully designed essentials delivered right to your door.',
        ctaText: 'Shop Furniture',
        ctaLink: '/collections?category=furniture',
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85',
        imagePosition: 'left',
        bgColor: '#ffffff',
      },
    },
    {
      id: 'sec-carousel-1',
      type: 'IMAGE_CAROUSEL',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'md', bodySize: 'sm', textAlign: 'left' },
      colors: { ...defaultColors, bgColor: '#f1f5f9' },
      spacing: { paddingTop: 32, paddingBottom: 32, borderRadius: 'sm', maxWidth: 'xl' },
      mobile: { ...defaultMobileSettings, paddingY: 20, textAlign: 'center' },
      props: {
        title: 'Lifestyle Lookbook',
        heightPx: 380,
        showDots: true,
        slides: [
          {
            id: 'slide-1',
            title: 'Beauty & Self-Care',
            subtitle: 'Everyday skincare and cosmetic favorites',
            imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=85',
            ctaText: 'Explore Beauty',
            ctaLink: '/collections?category=beauty',
          },
          {
            id: 'slide-2',
            title: 'Signature Fragrances',
            subtitle: 'Timeless scents curated for every season',
            imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1400&q=85',
            ctaText: 'Explore Fragrances',
            ctaLink: '/collections?category=fragrances',
          },
          {
            id: 'slide-3',
            title: 'Fresh Pantry & Groceries',
            subtitle: 'Daily kitchen staples delivered fast',
            imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85',
            ctaText: 'Explore Groceries',
            ctaLink: '/collections?category=groceries',
          },
        ],
      },
    },
    {
      id: 'sec-grid-1',
      type: 'PRODUCT_GRID',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'md', bodySize: 'xs' },
      colors: { ...defaultColors, bgColor: '#f1f5f9' },
      spacing: { paddingTop: 28, paddingBottom: 36, borderRadius: 'sm', maxWidth: 'xl' },
      mobile: { ...defaultMobileSettings, paddingY: 20, columns: 2 },
      props: {
        title: 'Explore All Products',
        subtitle: 'Filter by live API collections, sort by price or rating, and search instantaneously.',
        columns: 4,
        categoryFilter: 'All',
        maxItems: 12,
        showSearch: true,
        showFilters: true,
      },
    },
    {
      id: 'sec-reviews-1',
      type: 'REVIEWS_SECTION',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'md', bodySize: 'xs' },
      colors: { ...defaultColors, bgColor: '#f8fafc' },
      spacing: { paddingTop: 40, paddingBottom: 40, borderRadius: 'sm', maxWidth: 'xl' },
      mobile: { ...defaultMobileSettings, paddingY: 24, textAlign: 'left' },
      props: {
        heading: 'Loved by Thousands of Shoppers',
        subheading: 'Verified reviews from customers across India.',
        bgColor: '#f8fafc',
        reviews: [
          { id: 'r1', author: 'Rohan Deshmukh', role: 'Verified Buyer, Mumbai', quote: 'Fast delivery and the furniture quality exceeded expectations. Love the clean checkout.', rating: 5 },
          { id: 'r2', author: 'Priya Menon', role: 'Verified Buyer, Bengaluru', quote: 'Ordering beauty and fragrance essentials in one place with instant filtering is effortless.', rating: 5 },
          { id: 'r3', author: 'Kabir Sharma', role: 'Verified Buyer, Pune', quote: 'Great packaging, transparent INR pricing, and smooth GST tax invoices.', rating: 4 },
        ],
      },
    },
    {
      id: 'sec-newsletter-1',
      type: 'NEWSLETTER_BANNER',
      visible: true,
      typography: { ...defaultTypography, headingSize: 'lg', bodySize: 'sm', textAlign: 'center' },
      colors: { bgColor: '#0f172a', textColor: '#ffffff', accentColor: '#10b981', buttonBgColor: '#10b981', buttonTextColor: '#020617' },
      spacing: { paddingTop: 44, paddingBottom: 44, borderRadius: 'none', maxWidth: 'md' },
      mobile: { ...defaultMobileSettings, paddingY: 28, textAlign: 'center' },
      props: {
        heading: 'Get New Arrivals & Exclusive Offers',
        subheading: 'Join 12,000+ shoppers receiving seasonal lookbooks and early-access discounts.',
        buttonText: 'Subscribe',
        placeholder: 'you@example.com',
        bgColor: '#0f172a',
      },
    },
  ],
  templates: {
    home: [],
    collection: [],
    product: [],
  },
  activeTemplateIds: {
    home: 'tpl-home-default',
    collection: 'tpl-collection-default',
    product: 'tpl-product-default',
  },
};

// Populate default templates from initialSchema.sections
initialSchema.templates = {
  home: [
    {
      id: 'tpl-home-default',
      name: 'Default Home',
      pageType: 'home',
      sections: initialSchema.sections,
    },
  ],
  collection: [
    {
      id: 'tpl-collection-default',
      name: 'Default Collection',
      pageType: 'collection',
      sections: [
        {
          id: 'sec-col-grid-1',
          type: 'PRODUCT_GRID',
          visible: true,
          typography: { ...defaultTypography },
          colors: { ...defaultColors, bgColor: '#f1f5f9' },
          spacing: { ...defaultSpacing },
          mobile: { ...defaultMobileSettings, columns: 2 },
          props: {
            title: 'Collection Products',
            subtitle: 'Dynamically categorized from the live REST API.',
            columns: 4,
            categoryFilter: 'All',
            maxItems: 24,
            showSearch: true,
            showFilters: true,
          },
        },
      ],
    },
  ],
  product: [
    {
      id: 'tpl-product-default',
      name: 'Default Product',
      pageType: 'product',
      sections: [
        {
          id: 'sec-prod-trust-1',
          type: 'TRUST_BAR',
          visible: true,
          typography: { ...defaultTypography, headingSize: 'sm', bodySize: 'xs' },
          colors: { ...defaultColors },
          spacing: { ...defaultSpacing, paddingTop: 20, paddingBottom: 20 },
          mobile: { ...defaultMobileSettings, paddingY: 14 },
          props: {
            bgColor: '#ffffff',
            items: [
              { id: 'pt1', title: 'Free Express Delivery', subtitle: 'On orders above ₹4,999' },
              { id: 'pt2', title: 'Verified Quality', subtitle: 'Curated live API inventory' },
              { id: 'pt3', title: '14-Day Easy Returns', subtitle: 'Hassle-free pickup' },
              { id: 'pt4', title: 'GST Tax Invoicing', subtitle: 'Instant digital receipts' },
            ],
          },
        },
        {
          id: 'sec-prod-bestseller-1',
          type: 'BESTSELLER_CAROUSEL',
          visible: true,
          typography: { ...defaultTypography },
          colors: { ...defaultColors, bgColor: '#f8fafc' },
          spacing: { ...defaultSpacing },
          mobile: { ...defaultMobileSettings },
          props: {
            title: 'You May Also Like',
            subtitle: 'Popular picks across our live catalog.',
            categoryFilter: 'All',
            maxItems: 8,
            badgeText: 'RELATED',
          },
        },
      ],
    },
  ],
};
