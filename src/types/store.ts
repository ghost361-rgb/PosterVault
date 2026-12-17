export type PosterCategory =
  | 'Supercars'
  | 'Superhero Art'
  | 'Anime Art'
  | 'Sports'
  | 'Quotes'
  | 'Nature';

export type PosterSize = 'A4' | 'A3' | 'A2';

export type OrderStatus = 'Pending' | 'Confirmed' | 'Delivered' | 'Cancelled';

export interface PosterPrices {
  A4: number;
  A3: number;
  A2: number;
}

export interface Poster {
  id: string;
  title: string;
  category: PosterCategory;
  /** Either a local/remote image URL or `art://<variant>` for built-in vector gallery editions. */
  imageUrl: string;
  description: string;
  prices: PosterPrices;
  featured: boolean;
  quoteOverlay?: {
    line1: string;
    line2?: string;
    caption?: string;
  };
  createdAt: string;
}

export interface CartItem {
  posterId: string;
  title: string;
  category: PosterCategory;
  imageUrl: string;
  quoteOverlay?: Poster['quoteOverlay'];
  size: PosterSize;
  unitPrice: number;
  quantity: number;
}

export interface OrderItem {
  posterId: string;
  title: string;
  size: PosterSize;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: 'Cash on Delivery';
  status: OrderStatus;
  createdAt: string;
}

export interface CheckoutFormValues {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
}

export type CheckoutFormErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  posterTitle: string;
  size: PosterSize;
  rating: number;
  comment: string;
}
