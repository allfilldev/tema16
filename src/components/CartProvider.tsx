'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { site } from '@/content/site';

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  color: string;
  size: string;
  price: number;
  compareAt?: number;
  image: string;
  qty: number;
};

type NewItem = Omit<CartItem, 'key'>;

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  discount: number;
  ready: boolean;
  promo: boolean;
  setPromo: (on: boolean) => void;
  add: (items: NewItem | NewItem[]) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  /** Barang yang baru ditambahkan, untuk popup "Masuk keranjang". */
  notice: CartItem[] | null;
  closeNotice: () => void;
  wishlist: string[];
  toggleWish: (slug: string) => void;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = 'gerak-cart-v1';
const MAX_QTY = 10;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [promo, setPromo] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<CartItem[] | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        setItems(data.items ?? []);
        setPromo(!!data.promo);
        setWishlist(data.wishlist ?? []);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, promo, wishlist }));
    } catch {}
  }, [items, promo, wishlist, ready]);

  const add = useCallback((input: NewItem | NewItem[]) => {
    const list = (Array.isArray(input) ? input : [input]).map((i) => ({ ...i, key: `${i.slug}:${i.color}:${i.size}` }));
    setItems((prev) => {
      let next = [...prev];
      for (const item of list) {
        const found = next.find((i) => i.key === item.key);
        next = found
          ? next.map((i) => (i.key === item.key ? { ...i, qty: Math.min(MAX_QTY, i.qty + item.qty) } : i))
          : [...next, { ...item, qty: Math.min(MAX_QTY, item.qty) }];
      }
      return next;
    });
    setNotice(list);
  }, []);

  const setQty = useCallback(
    (key: string, qty: number) => setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, Math.max(1, qty)) } : i))),
    [],
  );
  const remove = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);
  const closeNotice = useCallback(() => setNotice(null), []);
  const toggleWish = useCallback(
    (slug: string) => setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug])),
    [],
  );

  const value = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
    const discount = promo ? Math.round((subtotal * site.promo.percent) / 100) : 0;
    return {
      items,
      ready,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      discount,
      promo,
      setPromo,
      add,
      setQty,
      remove,
      clear,
      notice,
      closeNotice,
      wishlist,
      toggleWish,
    };
  }, [items, ready, promo, add, setQty, remove, clear, notice, closeNotice, wishlist, toggleWish]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart harus dipakai di dalam CartProvider');
  return ctx;
}
