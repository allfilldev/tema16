'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/content/types';
import { cn, rupiah, savePct } from '@/lib/utils';
import { useCart } from './CartProvider';
import { quickItem } from './QuickAdd';
import { Tag } from './Tag';
import { WishButton } from './WishButton';

type Props = {
  product: Product;
  /** Posisi label diskon atau "Baru". */
  tagAt?: 'top' | 'bottom';
  /** Tampilkan pilihan ukuran cepat saat kartu di-hover (desktop). */
  quick?: boolean;
  wish?: boolean;
  sizes?: string;
  className?: string;
};

export function ProductCard({ product: p, tagAt = 'top', quick, wish, sizes = '(min-width: 1024px) 25vw, 50vw', className }: Props) {
  const { add } = useCart();
  const pct = savePct(p.price, p.compareAt);
  const tag = pct ? `-${pct}%` : p.badge;
  const color = p.colors[0];
  const alt = p.colors[1];

  return (
    <div className={cn('pc group relative', className)}>
      <Link href={`/produk/${p.slug}`} className="block">
        <div className="pc-shine relative aspect-[4/5] overflow-hidden bg-card">
          <Image src={color.image} alt={`${p.name} warna ${color.name}`} fill sizes={sizes} className="pc-img object-cover" />
          {/* Saat hover, foto berganti ke warna kedua. */}
          {alt && <Image src={alt.image} alt="" aria-hidden fill sizes={sizes} className="pc-alt object-cover" />}
          {tag && <Tag sale={!!pct} className={cn('pc-tag absolute left-2.5', tagAt === 'top' ? 'top-2.5' : 'bottom-2.5')}>{tag}</Tag>}
        </div>
        <div className="mt-2.5 flex gap-1.5" aria-label={`${p.colors.length} warna`}>
          {p.colors.map((c) => (
            <span key={c.name} title={c.name} className="size-3.5 border border-[#cfcfcf] transition-transform duration-300 group-hover:scale-110" style={{ background: c.hex }} />
          ))}
        </div>
        <div className="mt-2 flex justify-between gap-2">
          <p className="text-sm font-semibold sm:text-[15px]">{p.name}</p>
          <p className="text-[13px] whitespace-nowrap">★ {p.rating.toFixed(1)}</p>
        </div>
        <p className="mt-0.5 mb-1 text-[13px] text-subtle">{p.fit} · {color.name}</p>
        <p className="text-sm font-bold sm:text-[15px]">
          {rupiah(p.price)} {p.compareAt && <s className="font-normal text-faint">{rupiah(p.compareAt)}</s>}
        </p>
      </Link>
      {wish && <WishButton slug={p.slug} name={p.name} className="absolute top-2.5 right-2.5" />}
      {quick && p.sizes.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex aspect-[4/5] items-end px-2.5 pb-2.5">
          <div className="pc-cta w-full bg-white p-2.5">
            <p className="mb-2 text-[13px] font-semibold">Tambah cepat</p>
            <div className="grid grid-cols-6 gap-1">
              {p.sizes.map((s) => {
                const sold = p.soldOut?.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={sold}
                    aria-label={`Tambah ${p.name} ukuran ${s}`}
                    onClick={() => add(quickItem(p, s))}
                    className="press border border-line-2 py-1.5 text-[13px] hover:bg-ink hover:text-white disabled:border-line disabled:text-[#aaaaaa] disabled:line-through disabled:hover:bg-white"
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
