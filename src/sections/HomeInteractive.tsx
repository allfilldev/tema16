'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { ProductCard } from '@/components/ProductCard';
import { quickItem } from '@/components/QuickAdd';
import { Rail } from '@/components/Rail';
import { styles } from '@/content/site';
import type { Product } from '@/content/types';
import { cn, rupiah } from '@/lib/utils';

type G = 'wanita' | 'pria';

function GenderToggle({ value, onChange, label }: { value: G; onChange: (g: G) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex gap-1.5">
      {(['wanita', 'pria'] as const).map((g) => (
        <button
          key={g}
          type="button"
          aria-pressed={value === g}
          onClick={() => onChange(g)}
          className={cn('pill capitalize', value === g && 'border-ink bg-ink text-white')}
        >
          {g === 'wanita' ? 'Wanita' : 'Pria'}
        </button>
      ))}
    </div>
  );
}

export function NewArrivals({ products }: { products: Product[] }) {
  const [g, setG] = useState<G>('wanita');
  const list = products.filter((p) => p.gender === 'unisex' || p.gender === g).slice(0, 8);
  return (
    <Rail
      className="pt-20 lg:pt-24"
      label="Produk"
      title={
        <div className="flex items-baseline gap-4">
          <h2 data-reveal="" className="cond text-4xl leading-none sm:text-5xl">Baru rilis</h2>
          <Link href="/koleksi?urut=terbaru" className="text-sm font-semibold underline-offset-4 hover:underline">Lihat semua</Link>
        </div>
      }
      extra={<GenderToggle value={g} onChange={setG} label="Pilih produk wanita atau pria" />}
    >
      {list.map((p) => (
        <div key={p.slug} className="w-[60vw] shrink-0 snap-start sm:w-[236px]">
          <ProductCard product={p} tagAt="bottom" sizes="240px" />
        </div>
      ))}
    </Rail>
  );
}

export function ActivityTiles() {
  const [g, setG] = useState<G>('wanita');
  return (
    <section className="container-page pt-24 lg:pt-28">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 data-reveal="" className="cond text-4xl leading-none sm:text-5xl">Mau ke mana hari ini?</h2>
        <GenderToggle value={g} onChange={setG} label="Pilih kategori wanita atau pria" />
      </div>
      <div data-reveal-stagger="" className="grid grid-cols-2 gap-1.5 lg:grid-cols-4">
        {styles.map((a) => (
          <Link key={a.id} href={`/koleksi/${g}?gaya=${a.id}`} className="lift block">
            <div className="relative aspect-[3/4] overflow-hidden bg-photo">
              <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </div>
            <p className="cond mt-2.5 text-2xl sm:text-[26px]">{a.label}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Titik di foto Set akhir pekan, urut sama dengan daftar produk. */
const LOOK_PINS = [
  { left: '55%', top: '34%' },
  { left: '44%', top: '66%' },
  { left: '53%', top: '91%' },
];

export function ShopTheLook({ items, image }: { items: { product: Product; colorIndex: number }[]; image: string }) {
  const { add } = useCart();
  const [sizes, setSizes] = useState<string[]>(items.map(() => 'M'));
  const total = items.reduce((s, i) => s + i.product.price, 0);
  return (
    <section className="container-page grid items-center gap-10 pt-24 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div className="relative aspect-[1340/1280] bg-photo">
        <Image src={image} alt="Pria memakai Set akhir pekan: kemeja linen zaitun, jeans straight, dan sneakers kanvas putih" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
        {LOOK_PINS.map((pin, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="absolute flex size-[34px] items-center justify-center rounded-full bg-white text-sm font-bold shadow-[0_0_0_6px_rgba(255,255,255,0.4)]"
            style={pin}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <div>
        <p className="mb-2.5 text-sm font-semibold text-muted">Satu set, siap jalan</p>
        <h2 data-reveal="" className="cond mb-3 text-5xl leading-[0.95] sm:text-6xl">Set akhir pekan</h2>
        <p className="mb-6 text-muted">Tiga item yang paling sering dibeli bersamaan. Pilih ukuran masing-masing, lalu masukkan sekaligus.</p>
        {items.map(({ product: p, colorIndex }, i) => {
          const color = p.colors[colorIndex];
          return (
            <div key={p.slug} className="flex items-center gap-4 border-t border-line py-3.5">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white">{i + 1}</span>
              <Link href={`/produk/${p.slug}`} className="relative h-[88px] w-[72px] shrink-0 bg-card">
                <Image src={color.image} alt={p.name} fill sizes="72px" className="object-cover" />
              </Link>
              <span className="min-w-0 flex-1">
                <Link href={`/produk/${p.slug}`} className="block font-semibold hover:underline">{p.name}</Link>
                <label className="mt-1 flex items-center gap-2 text-[13px] text-subtle">
                  Ukuran
                  <select
                    value={sizes[i]}
                    onChange={(e) => setSizes(sizes.map((s, j) => (j === i ? e.target.value : s)))}
                    className="h-8 border border-line-2 bg-white px-1.5 font-semibold text-ink"
                  >
                    {p.sizes.map((s) => (
                      <option key={s} value={s} disabled={p.soldOut?.includes(s)}>{s}</option>
                    ))}
                  </select>
                </label>
              </span>
              <span className="font-bold">{rupiah(p.price)}</span>
            </div>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink pt-4.5">
          <p>
            <span className="text-subtle">Total {items.length} item</span> <strong className="ml-2 text-xl">{rupiah(total)}</strong>
          </p>
          <button
            type="button"
            onClick={() => add(items.map(({ product, colorIndex }, i) => ({ ...quickItem(product, sizes[i]), color: product.colors[colorIndex].name, image: product.colors[colorIndex].image })))}
            className="btn bg-ink text-white hover:bg-black"
          >
            Tambah semua ke keranjang
          </button>
        </div>
      </div>
    </section>
  );
}

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <p role="status" className="max-w-md text-base font-semibold">
        Terima kasih sudah daftar. Kode GERAK10 bisa langsung dipakai di keranjang.
      </p>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="flex w-full max-w-[440px] gap-2"
    >
      <label htmlFor="email-diskon" className="sr-only">Email</label>
      <input id="email-diskon" type="email" required placeholder="Email kamu" className="h-[50px] min-w-0 flex-1 border border-ink bg-white px-4" />
      <button type="submit" className="btn h-[50px] bg-ink px-7 text-white">Daftar</button>
    </form>
  );
}
