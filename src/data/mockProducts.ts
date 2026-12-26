import type { Product } from '../types/store';

const CATEGORIES: Array<Product['category']> = [
  'Studio Monitors',
  'Audio Interfaces',
  'Synthesizers',
  'Accessories',
];

const MODEL_PREFIXES: Record<Product['category'], string[]> = {
  'Studio Monitors': ['Aura Nearfield', 'Mineral Reference', 'Klang Master', 'SubZero Active', 'Vector Field'],
  'Audio Interfaces': ['ConvertX', 'SonicLink', 'ZeroLat', 'PreampCore', 'PulseAD'],
  'Synthesizers': ['PolyDrift', 'MonoFlux', 'SubHarmonic', 'VectorFM', 'GrainLab'],
  'Accessories': ['IsoPad', 'ShieldXLR', 'AcousticPanel', 'StandPro', 'PatchBay'],
};

const CATEGORY_IMAGES: Record<Product['category'], string[]> = {
  'Studio Monitors': [
    'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=700&q=80',
  ],
  'Audio Interfaces': [
    'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=700&q=80',
  ],
  'Synthesizers': [
    'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=700&q=80',
  ],
  'Accessories': [
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80',
  ],
};

const SUFFIXES = ['MK-II', 'Pro', 'SE', 'Studio', 'Compact', 'Plus', 'Ultra', 'Reference', 'V3', 'HD'];
const COLORS = ['#1e293b', '#334155', '#0f172a', '#27272a', '#1f2937', '#3f3f46', '#18181b'];

const BASE_PRICES: Record<Product['category'], number> = {
  'Studio Monitors': 18999,
  'Audio Interfaces': 12499,
  'Synthesizers': 34999,
  'Accessories': 1499,
};

export function generateMockProducts(count = 512): Product[] {
  const products: Product[] = [];
  for (let i = 0; i < count; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    const prefixes = MODEL_PREFIXES[category];
    const prefix = prefixes[i % prefixes.length];
    const suffix = SUFFIXES[(i * 7) % SUFFIXES.length];
    const seriesNum = 100 + ((i * 13) % 899);
    const priceStep = ((i * 37) % 18) * 500;
    const priceInr = BASE_PRICES[category] + priceStep;
    const rating = Number((3.8 + ((i * 11) % 13) * 0.1).toFixed(1));
    const reviewCount = 12 + ((i * 29) % 420);
    const inStock = i % 9 !== 0;
    const isBestseller = i % 5 === 0 || rating >= 4.7;
    const catImgs = CATEGORY_IMAGES[category];
    const imageUrl = catImgs[i % catImgs.length];

    products.push({
      id: `prod-${String(i + 1).padStart(4, '0')}`,
      sku: `AUR-${category.slice(0, 3).toUpperCase()}-${String(i + 1).padStart(4, '0')}`,
      name: `${prefix} ${seriesNum} ${suffix}`,
      category,
      categoryLabel: category,
      priceInr,
      rating: Math.min(5.0, rating),
      reviewCount,
      inStock,
      isBestseller,
      description: `Precision-engineered ${category.toLowerCase()} unit calibrated for ultra-low distortion and tactile studio reliability. Built with brushed anodized aluminum housing and balanced signal paths.`,
      specs:
        category === 'Studio Monitors'
          ? '55Hz–28kHz • Class-D Bi-Amp'
          : category === 'Audio Interfaces'
          ? '32-bit/192kHz • USB-C Low Latency'
          : category === 'Synthesizers'
          ? 'Analog Signal Path • MIDI/CV'
          : 'CNC Aluminum • Studio Grade',
      imageUrl,
      imageColor: COLORS[i % COLORS.length],
    });
  }
  return products;
}

export const MOCK_PRODUCTS: Product[] = generateMockProducts(512);

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
