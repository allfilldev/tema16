'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { rupiah } from '@/lib/utils';
import { useCart } from './CartProvider';
import { Icon } from './Icon';
import { ShipProgress } from './ShipProgress';

/** Popup "Masuk keranjang" setelah produk ditambahkan. */
export function CartNotice() {
  const { notice, closeNotice, subtotal } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    closeNotice();
  }, [pathname, closeNotice]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(closeNotice, 9000);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeNotice();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [notice, closeNotice]);

  if (!notice) return null;
  const total = notice.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div
      role="dialog"
      aria-label="Ditambahkan ke keranjang"
      className="fixed top-[108px] lg:top-[116px] right-3 left-3 z-50 border border-ink bg-white p-5 shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:left-auto sm:w-[400px] lg:right-10"
    >
      <div className="mb-3.5 flex items-center justify-between">
        <p className="cond flex items-center gap-2 text-[22px]"><Icon name="check" size={20} stroke={2.4} /> Masuk keranjang</p>
        <button type="button" aria-label="Tutup" onClick={closeNotice} className="-mr-2 inline-flex size-10 items-center justify-center">
          <Icon name="close" size={20} stroke={2} />
        </button>
      </div>
      <ul className="max-h-60 overflow-y-auto border-b border-line">
        {notice.map((it) => (
          <li key={it.key} className="flex items-center gap-3.5 pb-3.5">
            <span className="relative h-[88px] w-[72px] shrink-0 bg-card">
              <Image src={it.image} alt="" fill sizes="72px" className="object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{it.name}</span>
              <span className="block text-[13px] text-subtle">{it.color} · Ukuran {it.size} · {it.qty} pcs</span>
            </span>
            <strong>{rupiah(it.price * it.qty)}</strong>
          </li>
        ))}
      </ul>
      {notice.length > 1 && <p className="mt-3 text-right text-sm">Total ditambahkan <strong>{rupiah(total)}</strong></p>}
      <ShipProgress subtotal={subtotal} className="mt-3.5 mb-4" />
      <div className="grid grid-cols-2 gap-2">
        <Link href="/keranjang" className="btn border border-ink">Lihat keranjang</Link>
        <Link href="/checkout" className="btn bg-ink text-white">Checkout</Link>
      </div>
    </div>
  );
}
