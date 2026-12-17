import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { sendOrderNotificationEmail } from '../lib/email';
import {
  loadCart,
  loadOrders,
  loadPosters,
  saveCart,
  saveOrders,
  savePosters,
} from '../lib/storage';
import {
  createOrderRemote,
  deletePosterRemote,
  fetchOrdersRemote,
  fetchPostersRemote,
  isSupabaseConfigured,
  updateOrderStatusRemote,
  upsertPosterRemote,
} from '../lib/supabase';
import type {
  CartItem,
  CheckoutFormValues,
  Order,
  OrderStatus,
  Poster,
  PosterSize,
} from '../types/store';
import {
  addOrUpdateCartItem,
  calculateCartTotals,
  DELIVERY_CHARGE_PKR,
  generateNextOrderNumber,
  removeCartItem,
  setCartItemQuantity,
  slugifyPosterId,
  validatePakistaniPhone,
} from '../utils/commerce';

export interface PosterInput {
  id?: string;
  title: string;
  category: Poster['category'];
  imageUrl: string;
  description: string;
  prices: Poster['prices'];
  featured: boolean;
}

interface StoreContextValue {
  posters: Poster[];
  orders: Order[];
  cart: CartItem[];
  cartTotals: ReturnType<typeof calculateCartTotals>;
  remoteConnected: boolean;
  addToCart: (poster: Poster, size: PosterSize, quantity?: number) => void;
  updateCartQuantity: (posterId: string, size: PosterSize, nextQuantity: number) => void;
  removeFromCart: (posterId: string, size: PosterSize) => void;
  clearCart: () => void;
  placeOrder: (values: CheckoutFormValues) => Promise<Order>;
  getOrderByNumber: (orderNumber: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  savePoster: (input: PosterInput) => Promise<Poster>;
  deletePoster: (posterId: string) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [posters, setPosters] = useState<Poster[]>(() => loadPosters());
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());
  const remoteConnected = isSupabaseConfigured();

  // Optional Supabase hydration when real credentials are configured in .env
  useEffect(() => {
    if (!remoteConnected) return;
    let active = true;
    (async () => {
      try {
        const [remotePosters, remoteOrders] = await Promise.all([
          fetchPostersRemote(),
          fetchOrdersRemote(),
        ]);
        if (!active) return;
        if (remotePosters && remotePosters.length > 0) {
          setPosters(remotePosters);
          savePosters(remotePosters);
        }
        if (remoteOrders) {
          setOrders(remoteOrders);
          saveOrders(remoteOrders);
        }
      } catch {
        // Keep localStorage layer active if remote endpoint is unreachable.
      }
    })();
    return () => {
      active = false;
    };
  }, [remoteConnected]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    savePosters(posters);
  }, [posters]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  const cartTotals = useMemo(() => calculateCartTotals(cart), [cart]);

  const addToCart = useCallback(
    (poster: Poster, size: PosterSize, quantity = 1) => {
      setCart((prev) => addOrUpdateCartItem(prev, poster, size, quantity));
    },
    [],
  );

  const updateCartQuantity = useCallback(
    (posterId: string, size: PosterSize, nextQuantity: number) => {
      setCart((prev) => setCartItemQuantity(prev, posterId, size, nextQuantity));
    },
    [],
  );

  const removeFromCart = useCallback((posterId: string, size: PosterSize) => {
    setCart((prev) => removeCartItem(prev, posterId, size));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const placeOrder = useCallback(
    async (values: CheckoutFormValues): Promise<Order> => {
      const totals = calculateCartTotals(cart);
      const phoneCheck = validatePakistaniPhone(values.phone);
      const orderNumber = generateNextOrderNumber(orders);
      const newOrder: Order = {
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `ord-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        orderNumber,
        customerName: values.fullName.trim(),
        phone: phoneCheck.valid ? phoneCheck.normalized : values.phone.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        notes: values.notes.trim(),
        items: cart.map((item) => ({
          posterId: item.posterId,
          title: item.title,
          size: item.size,
          unitPrice: item.unitPrice,
          quantity: item.quantity,
          lineTotal: item.unitPrice * item.quantity,
          imageUrl: item.imageUrl,
        })),
        subtotal: totals.subtotal,
        deliveryCharge: DELIVERY_CHARGE_PKR,
        total: totals.subtotal + DELIVERY_CHARGE_PKR,
        paymentMethod: 'Cash on Delivery',
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };

      const nextOrders = [newOrder, ...orders];
      setOrders(nextOrders);
      saveOrders(nextOrders);
      setCart([]);
      saveCart([]);

      // Best-effort remote persistence & Resend notification when configured
      await Promise.allSettled([
        createOrderRemote(newOrder),
        sendOrderNotificationEmail(newOrder),
      ]);

      return newOrder;
    },
    [cart, orders],
  );

  const getOrderByNumber = useCallback(
    (orderNumber: string) =>
      orders.find(
        (order) => order.orderNumber.toLowerCase() === orderNumber.trim().toLowerCase(),
      ),
    [orders],
  );

  const updateOrderStatus = useCallback(
    async (orderId: string, status: OrderStatus) => {
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? { ...order, status } : order)),
      );
      try {
        await updateOrderStatusRemote(orderId, status);
      } catch {
        // Local update already committed.
      }
    },
    [],
  );

  const savePoster = useCallback(
    async (input: PosterInput): Promise<Poster> => {
      const existing = input.id ? posters.find((p) => p.id === input.id) : undefined;
      const poster: Poster = existing
        ? {
            ...existing,
            title: input.title.trim(),
            category: input.category,
            imageUrl: input.imageUrl.trim(),
            description: input.description.trim(),
            prices: {
              A4: Math.max(1, Math.round(input.prices.A4)),
              A3: Math.max(1, Math.round(input.prices.A3)),
              A2: Math.max(1, Math.round(input.prices.A2)),
            },
            featured: input.featured,
          }
        : {
            id: slugifyPosterId(input.title),
            title: input.title.trim(),
            category: input.category,
            imageUrl: input.imageUrl.trim(),
            description: input.description.trim(),
            prices: {
              A4: Math.max(1, Math.round(input.prices.A4)),
              A3: Math.max(1, Math.round(input.prices.A3)),
              A2: Math.max(1, Math.round(input.prices.A2)),
            },
            featured: input.featured,
            createdAt: new Date().toISOString(),
          };

      setPosters((prev) =>
        existing
          ? prev.map((p) => (p.id === poster.id ? poster : p))
          : [poster, ...prev],
      );

      try {
        await upsertPosterRemote(poster);
      } catch {
        // Local update already committed.
      }

      return poster;
    },
    [posters],
  );

  const deletePoster = useCallback(async (posterId: string) => {
    setPosters((prev) => prev.filter((p) => p.id !== posterId));
    try {
      await deletePosterRemote(posterId);
    } catch {
      // Local update already committed.
    }
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      posters,
      orders,
      cart,
      cartTotals,
      remoteConnected,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      getOrderByNumber,
      updateOrderStatus,
      savePoster,
      deletePoster,
    }),
    [
      posters,
      orders,
      cart,
      cartTotals,
      remoteConnected,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      getOrderByNumber,
      updateOrderStatus,
      savePoster,
      deletePoster,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
