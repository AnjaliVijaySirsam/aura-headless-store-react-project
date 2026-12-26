import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  type ReactNode,
} from 'react';
import type { CollectionMeta, Product } from '../types/store';

interface DummyJsonProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
  images?: string[];
  brand?: string;
  sku?: string;
}

interface DummyJsonResponse {
  products: DummyJsonProduct[];
}

export function formatCategoryLabel(slug: string): string {
  if (slug === 'All') return 'All';
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'fb-1',
    sku: 'AURA-BTY-001',
    name: 'Velvet Matte Lipstick',
    category: 'beauty',
    categoryLabel: 'Beauty',
    priceInr: 1299,
    rating: 4.6,
    reviewCount: 84,
    inStock: true,
    isBestseller: true,
    description: 'Richly pigmented long-wear matte lip color with moisturizing botanical oils.',
    specs: 'Beauty • Demo Fallback',
    imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=80',
    imageColor: '#1e293b',
  },
  {
    id: 'fb-2',
    sku: 'AURA-FRG-002',
    name: 'Amber Noir Eau de Parfum',
    category: 'fragrances',
    categoryLabel: 'Fragrances',
    priceInr: 4999,
    rating: 4.8,
    reviewCount: 132,
    inStock: true,
    isBestseller: true,
    description: 'Warm amber, bergamot, and sandalwood notes crafted for lasting wear.',
    specs: 'Fragrances • Demo Fallback',
    imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80',
    imageColor: '#1e293b',
  },
  {
    id: 'fb-3',
    sku: 'AURA-FRN-003',
    name: 'Minimalist Linen Sofa',
    category: 'furniture',
    categoryLabel: 'Furniture',
    priceInr: 34999,
    rating: 4.7,
    reviewCount: 56,
    inStock: true,
    isBestseller: true,
    description: 'Solid oak frame with breathable woven linen cushions for modern living spaces.',
    specs: 'Furniture • Demo Fallback',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    imageColor: '#1e293b',
  },
  {
    id: 'fb-4',
    sku: 'AURA-GRC-004',
    name: 'Organic Coffee Beans',
    category: 'groceries',
    categoryLabel: 'Groceries',
    priceInr: 799,
    rating: 4.5,
    reviewCount: 95,
    inStock: true,
    isBestseller: true,
    description: 'Single-origin medium roast whole beans with cocoa and hazelnut notes.',
    specs: 'Groceries • Demo Fallback',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
    imageColor: '#1e293b',
  },
];

interface ProductsContextValue {
  products: Product[];
  collections: CollectionMeta[];
  isLoading: boolean;
  error: string | null;
  source: 'live-api' | 'fallback';
  refetch: () => void;
}

const ProductsContext = createContext<ProductsContextValue | null>(null);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<'live-api' | 'fallback'>('fallback');
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => {
    setTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function loadProducts() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch('https://dummyjson.com/products?limit=100', {
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: Failed to fetch products`);
        }
        const data = (await res.json()) as DummyJsonResponse;
        if (cancelled) return;

        const mapped: Product[] = data.products.map((item, idx) => {
          const slug = item.category.toLowerCase();
          return {
            id: `api-${item.id}`,
            sku: item.sku ?? `API-${String(item.id).padStart(4, '0')}`,
            name: item.title,
            category: slug,
            categoryLabel: formatCategoryLabel(slug),
            priceInr: Math.max(199, Math.round(item.price * 84)),
            rating: Number(Math.min(5, item.rating).toFixed(1)),
            reviewCount: 18 + ((item.id * 11) % 240),
            inStock: item.stock > 0,
            isBestseller: item.rating >= 4.4 || idx % 6 === 0,
            description: item.description,
            specs: item.brand ? `${item.brand} • ${formatCategoryLabel(slug)}` : formatCategoryLabel(slug),
            imageUrl: item.images?.[0] || item.thumbnail,
            images: item.images,
            brand: item.brand,
            imageColor: '#1e293b',
          };
        });

        setProducts(mapped);
        setSource('live-api');
      } catch (err) {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        setProducts(FALLBACK_PRODUCTS);
        setSource('fallback');
        setError(err instanceof Error ? err.message : 'Unable to reach remote API. Using fallback catalog.');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [tick]);

  const collections = useMemo<CollectionMeta[]>(() => {
    const map = new Map<string, CollectionMeta>();
    for (const p of products) {
      const existing = map.get(p.category);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(p.category, {
          slug: p.category,
          label: p.categoryLabel,
          count: 1,
          imageUrl: p.imageUrl,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [products]);

  return (
    <ProductsContext.Provider value={{ products, collections, isLoading, error, source, refetch }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts(): ProductsContextValue {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider');
  return ctx;
}
