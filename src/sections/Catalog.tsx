'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { Icon } from '@/components/Icon';
import { ProductCard } from '@/components/ProductCard';
import { type SortId, categories, filterColors, filterSizes, sortOptions, sortProducts } from '@/content/catalog';
import { site, styles } from '@/content/site';
import type { Product } from '@/content/types';
import { cn } from '@/lib/utils';

const PAGE = 9;

type Props = { products: Product[]; total: number };

export function Catalog({ products, total }: Props) {
  const params = useSearchParams();
  const { wishlist, ready } = useCart();

  const [kinds, setKinds] = useState<string[]>([]);
  const [category, setCategory] = useState<string>('');
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [acts, setActs] = useState<string[]>([]);
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [sort, setSort] = useState<SortId>('relevan');
  const [cols, setCols] = useState<3 | 4>(3);
  const [showFilter, setShowFilter] = useState(true);
  const [mobileFilter, setMobileFilter] = useState(false);
  const [limit, setLimit] = useState(PAGE);

  const q = params.get('q')?.trim().toLowerCase() ?? '';
  const favOnly = params.get('favorit') === '1';

  // Filter awal dari tautan, contoh /koleksi?kategori=kemeja atau ?gaya=kerja.
  useEffect(() => {
    setCategory(params.get('kategori') ?? '');
    const a = params.get('gaya');
    setActs(a ? [a] : []);
    const u = params.get('urut') as SortId | null;
    if (u && sortOptions.some((o) => o.id === u)) setSort(u);
    setLimit(PAGE);
  }, [params]);

  const kindList = useMemo(() => {
    const m = new Map<string, number>();
    products.forEach((p) => m.set(p.kind, (m.get(p.kind) ?? 0) + 1));
    return [...m.entries()].map(([label, count]) => ({ label, count, image: products.find((p) => p.kind === label)!.colors[0].image }));
  }, [products]);

  const result = useMemo(() => {
    const lo = Number(min.replace(/\D/g, '')) || 0;
    const hi = Number(max.replace(/\D/g, '')) || Infinity;
    const list = products.filter(
      (p) =>
        (!q || `${p.name} ${p.kind} ${p.colors.map((c) => c.name).join(' ')}`.toLowerCase().includes(q)) &&
        (!favOnly || wishlist.includes(p.slug)) &&
        (!category || p.category === category) &&
        (!kinds.length || kinds.includes(p.kind)) &&
        (!sizes.length || p.sizes.some((s) => sizes.includes(s) && !p.soldOut?.includes(s))) &&
        (!colors.length || p.colors.some((c) => colors.includes(c.name))) &&
        (!acts.length || p.styles.some((a) => acts.includes(a))) &&
        p.price >= lo &&
        p.price <= hi,
    );
    return sortProducts(list, sort);
  }, [products, q, favOnly, wishlist, category, kinds, sizes, colors, acts, min, max, sort]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) => {
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
    setLimit(PAGE);
  };

  const chips = [
    ...(category ? [{ label: categories.find((c) => c.id === category)?.name ?? category, clear: () => setCategory('') }] : []),
    ...kinds.map((k) => ({ label: k, clear: () => toggle(kinds, setKinds, k) })),
    ...sizes.map((s) => ({ label: `Ukuran: ${s}`, clear: () => toggle(sizes, setSizes, s) })),
    ...colors.map((c) => ({ label: c, clear: () => toggle(colors, setColors, c) })),
    ...acts.map((a) => ({ label: styles.find((x) => x.id === a)?.label ?? a, clear: () => toggle(acts, setActs, a) })),
    ...(min || max ? [{ label: `Harga ${min || '0'} sampai ${max || 'maks'}`, clear: () => (setMin(''), setMax('')) }] : []),
  ];
  const clearAll = () => {
    setCategory('');
    setKinds([]);
    setSizes([]);
    setColors([]);
    setActs([]);
    setMin('');
    setMax('');
  };

  const shown = result.slice(0, limit);
  const filtered = chips.length > 0 || !!q || favOnly;

  const filters = (
    <div className="text-sm">
      <Group title="Jenis">
        {kindList.map((k) => (
          <label key={k.label} className="flex items-center gap-2.5 py-1.5">
            <input type="checkbox" checked={kinds.includes(k.label)} onChange={() => toggle(kinds, setKinds, k.label)} className="size-[18px] accent-ink" />
            <span className="flex-1">{k.label}</span>
            <span className="text-faint">{k.count}</span>
          </label>
        ))}
      </Group>
      <Group title="Ukuran">
        <div className="grid grid-cols-3 gap-1.5">
          {filterSizes
            .filter((s) => products.some((p) => p.sizes.includes(s)))
            .map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={sizes.includes(s)}
                onClick={() => toggle(sizes, setSizes, s)}
                className={cn('h-10 border text-sm font-semibold', sizes.includes(s) ? 'border-ink bg-ink text-white' : 'border-line-2 bg-white')}
              >
                {s}
              </button>
            ))}
        </div>
      </Group>
      <Group title="Warna">
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {filterColors.map((c) => (
            <label key={c.name} className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={colors.includes(c.name)} onChange={() => toggle(colors, setColors, c.name)} className="peer sr-only" />
              <span className="size-5 rounded-full border border-[#cfcfcf] ring-offset-2 peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink" style={{ background: c.hex }} />
              {c.name}
            </label>
          ))}
        </div>
      </Group>
      <Group title="Harga">
        <div className="flex items-center gap-2">
          <label className="flex-1">
            <span className="sr-only">Harga minimum</span>
            <input inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value)} placeholder="Rp min" className="h-10 w-full border border-line-2 px-2.5" />
          </label>
          <span aria-hidden="true">sampai</span>
          <label className="flex-1">
            <span className="sr-only">Harga maksimum</span>
            <input inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value)} placeholder="Rp max" className="h-10 w-full border border-line-2 px-2.5" />
          </label>
        </div>
      </Group>
      <Group title="Gaya" last>
        {styles.map((a) => (
          <label key={a.id} className="flex items-center gap-2.5 py-1.5">
            <input type="checkbox" checked={acts.includes(a.id)} onChange={() => toggle(acts, setActs, a.id)} className="size-[18px] accent-ink" />
            {a.label}
          </label>
        ))}
      </Group>
    </div>
  );

  // Tile cerita dan promo diselipkan di grid saat tidak ada filter, sama seperti mockup.
  const storyAt = 3;
  const promoAt = 6;

  return (
    <>
      {kindList.length > 1 && (
        <section aria-label="Pilih jenis" className="container-page no-scrollbar flex gap-3 overflow-x-auto pb-8">
          <KindTile label="Semua" image={products[0].colors[0].image} active={!kinds.length} onClick={() => setKinds([])} />
          {kindList.map((k) => (
            <KindTile key={k.label} label={k.label} image={k.image} active={kinds.length === 1 && kinds[0] === k.label} onClick={() => (setKinds([k.label]), setLimit(PAGE))} />
          ))}
        </section>
      )}

      <div className="border-y border-line">
        <div className="container-page flex min-h-[60px] flex-wrap items-center gap-x-4 gap-y-2 py-2">
          <button type="button" onClick={() => setShowFilter((v) => !v)} className="hidden w-[248px] items-center gap-2 py-2.5 text-sm font-semibold lg:flex">
            <Icon name="filter" size={18} stroke={2} />
            {showFilter ? 'Sembunyikan filter' : 'Tampilkan filter'}
          </button>
          <button type="button" onClick={() => setMobileFilter(true)} className="flex items-center gap-2 py-2.5 text-sm font-semibold lg:hidden">
            <Icon name="filter" size={18} stroke={2} /> Filter {chips.length > 0 && `(${chips.length})`}
          </button>
          {chips.length > 0 && (
            <div className="hidden flex-wrap items-center gap-2 lg:flex">
              <span className="text-[13px] text-subtle">Filter aktif:</span>
              {chips.map((c) => (
                <button key={c.label} type="button" onClick={c.clear} className="flex items-center gap-2 bg-ink px-3 py-1.5 text-[13px] font-semibold text-white">
                  {c.label} <span aria-hidden="true">×</span>
                  <span className="sr-only">hapus filter</span>
                </button>
              ))}
              <button type="button" onClick={clearAll} className="px-1 py-1.5 text-[13px] font-semibold underline">Hapus semua</button>
            </div>
          )}
          <label className="ml-auto flex items-center gap-2 text-sm">
            <span className="hidden sm:inline">Urutkan</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortId)} className="h-10 border border-line-2 bg-white px-2.5 text-sm font-semibold">
              {sortOptions.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
          </label>
          <div role="group" aria-label="Tampilan" className="hidden gap-0.5 lg:flex">
            {([3, 4] as const).map((n) => (
              <button
                key={n}
                type="button"
                aria-label={`${n} kolom`}
                aria-pressed={cols === n}
                onClick={() => setCols(n)}
                className={cn('inline-flex size-10 items-center justify-center border', cols === n ? 'border-ink text-ink' : 'border-line-2 text-[#8a8a8a]')}
              >
                <Icon name={n === 3 ? 'grid3' : 'grid4'} size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className={cn('container-page grid items-start gap-10 pt-8', showFilter && 'lg:grid-cols-[248px_minmax(0,1fr)]')}>
        {showFilter && <aside aria-label="Filter" className="hidden lg:block">{filters}</aside>}

        <div>
          {(q || favOnly) && (
            <p className="mb-6 text-muted">
              {favOnly ? 'Produk yang kamu simpan di wishlist.' : `Hasil pencarian untuk “${params.get('q')}”.`}{' '}
              <Link href="/koleksi" className="font-semibold text-ink underline">Lihat semua produk</Link>
            </p>
          )}
          {ready && !shown.length ? (
            <div className="py-16 text-center">
              <p className="cond mb-2 text-4xl">{favOnly ? 'Wishlist masih kosong' : 'Produk tidak ditemukan'}</p>
              <p className="mb-6 text-muted">{favOnly ? 'Tekan ikon hati di produk untuk menyimpannya di sini.' : 'Coba kurangi filter atau ganti kata pencarian.'}</p>
              <button type="button" onClick={clearAll} className="btn bg-ink text-white">Hapus filter</button>
            </div>
          ) : (
            <div className={cn('grid grid-flow-row-dense grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5', cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3')}>
              {shown.map((p, i) => (
                <Fragment key={p.slug}>
                  {!filtered && i === storyAt && result.length > storyAt + 1 && <StoryTile />}
                  {!filtered && i === promoAt && result.length > promoAt + 1 && <PromoTile />}
                  <ProductCard product={p} quick wish sizes={cols === 4 ? '(min-width: 1024px) 22vw, 50vw' : '(min-width: 1024px) 28vw, 50vw'} />
                </Fragment>
              ))}
            </div>
          )}

          {shown.length > 0 && (
            <div className="pt-14 text-center">
              <p className="mb-3 text-sm text-muted">
                Menampilkan {shown.length} dari {result.length} produk{result.length !== total && ` (${total} di koleksi ini)`}
              </p>
              <div className="mx-auto mb-5 h-1 w-60 bg-line">
                <div className="h-1 bg-ink" style={{ width: `${Math.round((shown.length / result.length) * 100)}%` }} />
              </div>
              {shown.length < result.length && (
                <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn border border-ink hover:bg-ink hover:text-white">
                  Muat lebih banyak
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {mobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter produk">
          <button type="button" aria-label="Tutup filter" onClick={() => setMobileFilter(false)} className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-y-0 right-0 flex w-[min(90vw,380px)] flex-col bg-white">
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <p className="cond text-2xl">Filter</p>
              <button type="button" aria-label="Tutup filter" onClick={() => setMobileFilter(false)} className="-mr-2 inline-flex size-11 items-center justify-center">
                <Icon name="close" size={22} stroke={2} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">{filters}</div>
            <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
              <button type="button" onClick={clearAll} className="btn border border-ink">Hapus</button>
              <button type="button" onClick={() => setMobileFilter(false)} className="btn bg-ink text-white">Lihat {result.length} produk</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Group({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <details open className={cn('group py-4.5 first:pt-0', !last && 'border-b border-line')}>
      <summary className="cond mb-2.5 flex cursor-pointer justify-between text-xl">
        {title}
        <Icon name="down" size={18} stroke={2} className="transition-transform group-open:rotate-180" />
      </summary>
      {children}
    </details>
  );
}

function KindTile({ label, image, active, onClick }: { label: string; image: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className="w-[104px] shrink-0 text-left sm:w-[132px]">
      <span className={cn('relative block aspect-square overflow-hidden border-2 bg-card', active ? 'border-ink' : 'border-transparent')}>
        <Image src={image} alt="" fill sizes="132px" className="object-cover object-[50%_45%]" />
      </span>
      <span className={cn('mt-2 block text-sm', active ? 'font-bold' : 'font-normal')}>{label}</span>
    </button>
  );
}

function StoryTile() {
  return (
    <div className="relative col-span-2 min-h-[440px] bg-photo lg:min-h-[480px]">
      <Image src="/images/koleksi-banner.webp" alt="Wanita memakai cardigan rajut hitam, kaos putih, dan kulot bersandar di dinding putih" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      <div className="absolute bottom-4 left-4 w-[min(340px,calc(100%-2rem))] bg-white p-6 sm:bottom-6 sm:left-6">
        <span className="cond inline-block bg-accent px-2 py-0.5 text-sm">Gaya kerja</span>
        <p className="cond mt-3 mb-2 text-[40px] leading-[0.95]">Rapi tanpa ribet</p>
        <p className="mb-4 text-sm text-muted">Cardigan, blus, dan kulot yang gampang dipadukan untuk ke kantor.</p>
        <Link href="/koleksi?gaya=kerja" className="btn min-h-11 bg-ink px-5 text-[17px] text-white hover:bg-black">Lihat gaya kerja</Link>
      </div>
    </div>
  );
}

function PromoTile() {
  return (
    <div className="col-span-2 flex min-h-[320px] flex-col justify-between gap-6 bg-accent p-7 sm:col-span-1 lg:min-h-[480px]">
      <p className="cond text-[clamp(2.75rem,5vw,4rem)] leading-[0.9]">Diskon 10% pesanan pertama</p>
      <div>
        <p className="mb-3">Pakai kode ini di keranjang sebelum checkout lewat WhatsApp.</p>
        <p className="cond border-2 border-dashed border-ink py-2 text-center text-[28px]">{site.promo.code}</p>
      </div>
    </div>
  );
}
