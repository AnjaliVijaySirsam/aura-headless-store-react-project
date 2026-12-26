export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  categoryLabel: string;
  priceInr: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isBestseller: boolean;
  description: string;
  specs: string;
  imageUrl: string;
  images?: string[];
  brand?: string;
  imageColor: string;
}

export interface CollectionMeta {
  slug: string;
  label: string;
  count: number;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  gstin?: string;
}

export type PaymentMethod = 'UPI' | 'CARD' | 'NETBANKING';

export interface PaymentDetails {
  method: PaymentMethod;
  upiId?: string;
  cardLast4?: string;
  bankName?: string;
}

export interface OrderReceipt {
  orderId: string;
  timestamp: string;
  items: CartItem[];
  shipping: ShippingDetails;
  payment: PaymentDetails;
  subtotal: number;
  gst: number;
  shippingFee: number;
  grandTotal: number;
}
