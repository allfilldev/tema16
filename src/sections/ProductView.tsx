'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { Icon } from '@/components/Icon';
import { QtyInput } from '@/components/QtyInput';
import { Tag } from '@/components/Tag';
import { WishButton } from '@/components/WishButton';
import { site } from '@/content/site';
import type { Product } from '@/content/types';
import { cn, rupiah, savePct, stars, waLink } from '@/lib/utils';

export function ProductView({ product: p }: { product: Product }) {
  const { add } = useCart();
  const single = p.sizes.length === 1;
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(single ? p.sizes[0] : '');
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const color = p.colors[colorIdx];
  const pct = savePct(p.price, p.compareAt);
  const others = p.colors.filter((_, i) => i !== colorIdx).map((c) => ({ src: c.image, alt: `${p.name} warna ${c.name}`, packshot: true }));
  const images = [
    { src: color.image, alt: `${p.name} warna ${color.name}`, packshot: true },
    ...(colorIdx === 0 && p.gallery ? p.gallery.map((src, i) => ({ src, alt: `${p.name}, foto ${i + 2}`, packshot: false })) : []),
    ...others,
  ].slice(0, 4);

  const item = () => ({ slug: p.slug, name: p.name, color: color.name, size, price: p.price, compareAt: p.compareAt, image: color.image, qty });

  const addToCart = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    add(item());
  };

  const directWa = () => {
    const text = [
      'Halo Gerak, saya mau pesan:',
      `${p.name} (${color.name}${size ? `, ${size}` : ''}) x${qty} = ${rupiah(p.price * qty)}`,
      ...(size ? [] : ['Saya belum yakin ukurannya, boleh dibantu?']),
      `Link: ${site.url}/produk/${p.slug}`,
    ].join('\n');
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-14">
      <div className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0">
        {images.map((im, i) => (
          <div key={im.src} className={cn('relative aspect-[4/5] w-[86vw] shrink-0 snap-center sm:w-auto', im.packshot ? 'bg-card' : 'bg-photo', images.length === 1 && 'sm:col-span-2 sm:mx-auto sm:w-3/4')}>
            <Image src={im.src} alt={im.alt} fill priority={i === 0} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 86vw" className="object-cover" />
            {i === 0 && pct > 0 && <Tag sale className="absolute top-3 left-3">-{pct}%</Tag>}
          </div>
        ))}
      </div>

      <div className="lg:sticky lg:top-[130px]">
        <div className="mb-3 flex gap-2">
          {p.sport && <span className="cond bg-accent px-2 py-0.5 text-sm">Lini olahraga</span>}
          {p.linen && <span className="cond bg-accent px-2 py-0.5 text-sm">Koleksi Linen</span>}
          {p.badge && <span className="cond border border-ink px-[7px] py-px text-sm">{p.badge}</span>}
        </div>
        <h1 className="cond text-5xl leading-[0.95] sm:text-6xl">{p.name}</h1>
        <a href="#ulasan" className="mt-2 mb-3.5 inline-block text-sm hover:underline">
          <span className="text-accent-ink">{stars(p.rating)}</span> {p.rating.toFixed(1)} · {p.reviewCount} ulasan
        </a>
        <p className="mb-6 flex flex-wrap items-baseline gap-2.5">
          <strong className="text-[26px]">{rupiah(p.price)}</strong>
          {p.compareAt && (
            <>
              <s className="text-faint">{rupiah(p.compareAt)}</s>
              <span className="text-[13px] font-bold text-accent-ink">Hemat {rupiah(p.compareAt - p.price)}</span>
            </>
          )}
        </p>

        <p className="mb-2.5 font-semibold">
          Warna: <span className="font-normal">{color.name}</span>
        </p>
        <div role="group" aria-label="Pilih warna" className="mb-6 flex gap-2">
          {p.colors.map((c, i) => (
            <button
              key={c.name}
              type="button"
              aria-label={c.name}
              aria-pressed={i === colorIdx}
              onClick={() => setColorIdx(i)}
              className={cn('size-12 border-2 bg-white p-[3px]', i === colorIdx ? 'border-ink' : 'border-transparent hover:border-line-2')}
            >
              <span className="block size-full border border-line-2" style={{ background: c.hex }} />
            </button>
          ))}
        </div>

        {!single && (
          <>
            <div className="mb-2.5 flex items-baseline justify-between">
              <p className="font-semibold">Ukuran {size && <span className="font-normal">{size}</span>}</p>
              <a href="#ukuran" className="text-sm font-semibold underline-offset-4 hover:underline">Panduan ukuran</a>
            </div>
            <div role="group" aria-label="Pilih ukuran" className="grid grid-cols-6 gap-1.5">
              {p.sizes.map((s) => {
                const sold = p.soldOut?.includes(s);
                const on = size === s;
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={on}
                    disabled={sold}
                    aria-label={sold ? `${s}, habis` : s}
                    onClick={() => (setSize(s), setSizeError(false))}
                    className={cn(
                      'h-12 border font-semibold',
                      on ? 'border-ink bg-ink text-white' : 'border-line-2 bg-white hover:border-ink',
                      sold && 'border-[#e6e6e6] text-[#aaaaaa] line-through hover:border-[#e6e6e6]',
                    )}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            {sizeError && <p role="alert" className="mt-2 text-sm font-semibold text-accent-ink">Pilih ukuran dulu, ya.</p>}
          </>
        )}
        <p className="mt-2.5 mb-6 text-[13px] text-subtle">{p.sizeNote ?? (single ? 'Satu ukuran untuk semua.' : `Potongan ${p.fit.toLowerCase()}.`)}</p>

        <div className="mb-2.5 flex gap-2">
          <QtyInput value={qty} onChange={setQty} label={p.name} size="lg" />
          <button type="button" onClick={addToCart} className="btn h-[54px] flex-1 px-3 text-base whitespace-nowrap bg-ink text-white hover:bg-black sm:text-xl">
            Tambah ke keranjang
          </button>
          <WishButton slug={p.slug} name={p.name} boxed />
        </div>
        <button type="button" onClick={directWa} className="btn h-[52px] w-full border border-ink hover:bg-ink hover:text-white">
          <Icon name="whatsapp" size={20} /> Pesan langsung via WhatsApp
        </button>

        <ul className="my-6 grid gap-2 bg-soft px-5 py-4.5 text-sm">
          <li>Gratis ongkir untuk belanja di atas {rupiah(site.freeShipping)}</li>
          {!single && <li>Tukar ukuran gratis dalam 14 hari</li>}
          <li>Dikirim 1 sampai 2 hari kerja dari Bandung</li>
        </ul>

        {[
          { t: 'Deskripsi', b: p.description, open: true },
          { t: 'Bahan dan perawatan', b: p.material },
          { t: 'Pengiriman dan tukar', b: 'Dikirim dari Bandung lewat JNE, J&T, atau SiCepat. Tukar ukuran gratis selama label masih terpasang dan produk belum dicuci.' },
        ].map((d, i, arr) => (
          <details key={d.t} open={d.open} className={cn('group border-t border-line py-4', i === arr.length - 1 && 'border-b')}>
            <summary className="cond flex cursor-pointer justify-between text-xl">
              {d.t}
              <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2.5 text-muted">{d.b}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
