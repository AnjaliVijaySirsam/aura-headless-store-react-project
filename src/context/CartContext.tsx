import {
  createContext,
  useContext,
  useState,
  useEffect,
  useOptimistic,
  useTransition,
  useCallback,
  type ReactNode,
} from 'react';
import type { CartItem, Product } from '../types/store';

const CART_STORAGE_KEY = 'aura_cart_items';
const MAX_QTY_PER_SKU = 5;

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  optimisticItems: CartItem[];
  isPending: boolean;
  isDrawerOpen: boolean;
  error: string | null;
  totalCount: number;
  subtotal: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  clearError: () => void;
  addToCart: (product: Product, qty?: number) => void;
  updateQuantity: (productId: string, nextQty: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const [optimisticItems, applyOptimistic] = useOptimistic<
    CartItem[],
    { productId: string; nextQty: number; product?: Product }
  >(items, (current, action) => {
    if (action.nextQty <= 0) return current.filter((item) => item.product.id !== action.productId);
    const exists = current.some((i) => i.product.id === action.productId);
    if (exists) return current.map((item) => (item.product.id === action.productId ? { ...item, quantity: action.nextQty } : item));
    if (action.product) return [...current, { product: action.product, quantity: action.nextQty }];
    return current;
  });

  useEffect(() => {
    try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  const verifyStockAsync = useCallback(async (qty: number): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    if (qty > MAX_QTY_PER_SKU) throw new Error(`Maximum ${MAX_QTY_PER_SKU} units per studio hardware SKU allowed. Quantity reverted.`);
  }, []);

  const updateQuantity = useCallback(
    (productId: string, nextQty: number) => {
      setError(null);
      startTransition(async () => {
        applyOptimistic({ productId, nextQty });
        try {
          await verifyStockAsync(nextQty);
          setItems((prev) =>
            nextQty <= 0
              ? prev.filter((item) => item.product.id !== productId)
              : prev.map((item) => (item.product.id === productId ? { ...item, quantity: nextQty } : item))
          );
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Maximum 5 units per studio hardware SKU allowed. Quantity reverted.');
          setItems((prev) =>
            prev.map((item) => (item.product.id === productId && item.quantity > MAX_QTY_PER_SKU ? { ...item, quantity: MAX_QTY_PER_SKU } : item))
          );
        }
      });
    },
    [applyOptimistic, verifyStockAsync]
  );

  const addToCart = useCallback(
    (product: Product, qty = 1) => {
      setError(null);
      setIsDrawerOpen(true);
      const existing = items.find((i) => i.product.id === product.id);
      const nextQty = (existing?.quantity ?? 0) + qty;
      startTransition(async () => {
        applyOptimistic({ productId: product.id, nextQty, product });
        try {
          await verifyStockAsync(nextQty);
          setItems((prev) => {
            const found = prev.find((i) => i.product.id === product.id);
            if (found) return prev.map((i) => (i.product.id === product.id ? { ...i, quantity: nextQty } : i));
            return [...prev, { product, quantity: Math.min(qty, MAX_QTY_PER_SKU) }];
          });
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Maximum 5 units per studio hardware SKU allowed. Quantity reverted.');
        }
      });
    },
    [items, applyOptimistic, verifyStockAsync]
  );

  const removeItem = useCallback((productId: string) => { setError(null); setItems((prev) => prev.filter((item) => item.product.id !== productId)); }, []);
  const clearCart = useCallback(() => { setError(null); setItems([]); }, []);
  const totalCount = optimisticItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = optimisticItems.reduce((sum, i) => sum + i.product.priceInr * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, optimisticItems, isPending, isDrawerOpen, error, totalCount, subtotal, openDrawer: () => setIsDrawerOpen(true), closeDrawer: () => setIsDrawerOpen(false), clearError: () => setError(null), addToCart, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
