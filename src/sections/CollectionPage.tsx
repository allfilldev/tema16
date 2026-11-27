import Link from 'next/link';
import { Suspense } from 'react';
import { type Collection, collectionHref, collectionProducts, collections } from '@/content/catalog';
import { Catalog } from './Catalog';

const guides = [
  { q: 'Cara memilih ukuran kaos dan kemeja', a: 'Bandingkan lebar dada di tabel ukuran dengan kaos favoritmu yang dibentangkan. Kalau di antara dua ukuran, pilih yang lebih besar.' },
  { q: 'Bedanya regular fit, relaxed fit, dan oversized', a: 'Regular fit sedikit longgar, relaxed fit lebih lega di badan, oversized jatuh lebih lebar di bahu dan lengan.' },
  { q: 'Merawat katun dan linen supaya awet', a: 'Cuci terbalik dengan air dingin, jemur di tempat teduh, dan setrika suhu sedang. Linen memang sedikit kusut, itu sifat kainnya.' },
];

export function CollectionPage({ collection }: { collection: Collection }) {
  const list = collectionProducts(collection);
  const related = collections.filter((c) => c.slug !== collection.slug && c.slug !== 'semua').slice(0, 4);
  return (
    <>
      <section className="container-page py-7">
        <nav aria-label="Breadcrumb" className="text-[13px] text-subtle">
          <Link href="/" className="hover:underline">Beranda</Link>
          {collection.slug !== 'semua' && (
            <>
              {' / '}
              <Link href="/koleksi" className="hover:underline">Koleksi</Link>
            </>
          )}
          {' / '}
          <span aria-current="page" className="text-ink">{collection.title}</span>
        </nav>
        <div className="mt-3 flex flex-wrap items-baseline gap-4">
          <h1 className="cond text-5xl leading-[0.95] sm:text-[72px]">{collection.title}</h1>
          <span className="text-subtle">{list.length} produk</span>
        </div>
        <p className="mt-2 max-w-[640px] text-muted">{collection.intro}</p>
      </section>

      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Catalog products={list} total={list.length} />
      </Suspense>

      <section className="container-page pt-18">
        <h2 className="cond mb-2 text-[32px]">Tentang pakaian Gerak</h2>
        {guides.map((g, i) => (
          <details key={g.q} className={`group border-t border-line py-4 ${i === guides.length - 1 ? 'border-b' : ''}`}>
            <summary className="flex cursor-pointer justify-between gap-4 font-semibold">
              {g.q}
              <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2.5 max-w-[760px] text-muted">{g.a}</p>
          </details>
        ))}
      </section>

      <section className="container-page pt-10 pb-18">
        <p className="mb-3 font-semibold">Koleksi lain</p>
        <div className="flex flex-wrap gap-2">
          {related.map((c) => (
            <Link key={c.slug} href={collectionHref(c.slug)} className="pill hover:border-ink">{c.title}</Link>
          ))}
        </div>
      </section>
    </>
  );
}
