'use client';

import type { Product } from '@/content/types';
import { cn } from '@/lib/utils';
import { useCart } from './CartProvider';

/** Masukkan produk dengan warna pertama dan ukuran bawaan (M atau All size). */
export function quickItem(p: Product, size?: string) {
  const s = size ?? (p.sizes.includes('M') ? 'M' : p.sizes[0]);
  return { slug: p.slug, name: p.name, color: p.colors[0].name, size: s, price: p.price, compareAt: p.compareAt, image: p.colors[0].image, qty: 1 };
}

export function QuickAdd({ product, label = '+ Keranjang', className }: { product: Product; label?: string; className?: string }) {
  const { add } = useCart();
  return (
    <button
      type="button"
      onClick={() => add(quickItem(product))}
      className={cn('border border-ink bg-white px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors hover:bg-ink hover:text-white', className)}
    >
      {label}
    </button>
  );
}
