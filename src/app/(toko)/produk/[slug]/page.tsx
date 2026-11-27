import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/Icon';
import { QuickAdd } from '@/components/QuickAdd';
import { reviewsFor, sizeCharts } from '@/content/catalog';
import { getProduct, pick, products } from '@/content/products';
import { site } from '@/content/site';
import { rupiah, waLink } from '@/lib/utils';
import { ProductView } from '@/sections/ProductView';
import { Reviews } from '@/sections/Reviews';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: `/produk/${p.slug}` },
    openGraph: { images: [{ url: p.colors[0].image, width: 1000, height: 1250 }] },
  };
}

const FEATURES_SPORT = [
  { icon: 'drop', title: 'Cepat kering', text: 'Keringat menguap lebih cepat, kain tidak menempel berat di badan.' },
  { icon: 'mesh', title: 'Ventilasi di titik panas', text: 'Udara masuk di bagian yang paling cepat berkeringat.' },
  { icon: 'seam', title: 'Jahitan flatlock', text: 'Sambungan rata, tidak menggesek kulit saat latihan lama.' },
] as const;

const FEATURES_DAILY = [
  { icon: 'drop', title: 'Bahan adem', text: 'Dipilih untuk cuaca tropis, nyaman dipakai dari pagi sampai malam.' },
  { icon: 'seam', title: 'Jahitan rapi', text: 'Diperiksa satu per satu sebelum dikemas, tidak ada benang lepas.' },
  { icon: 'check', title: 'Tukar ukuran 14 hari', text: 'Kurang pas? Tukar gratis selama label masih terpasang.' },
] as const;

/** Pasangan "Lengkapi setnya" per kategori. */
const PAIRS: Record<string, string[]> = {
  kaos: ['jeans-straight', 'jaket-denim', 'sneakers-kanvas', 'topi-baseball'],
  kemeja: ['chino', 'kulot', 'sneakers-kanvas', 'tas-tote'],
  outer: ['kaos-katun', 'jeans-straight', 'sneakers-kanvas', 'tas-ransel'],
  celana: ['kaos-katun', 'kemeja-linen', 'sneakers-kanvas', 'tas-tote'],
  sepatu: ['kaos-katun', 'jeans-straight', 'topi-baseball', 'tas-tote'],
  aksesoris: ['kaos-katun', 'kemeja-oxford', 'jeans-straight', 'sneakers-kanvas'],
  olahraga: ['legging-seamless', 'jaket-windbreaker', 'sneakers-lari', 'topi-baseball'],
};

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const apparel = p.sizes.length > 1;
  const chart = p.sizeChart ? sizeCharts[p.sizeChart] : null;
  const features = p.sport ? FEATURES_SPORT : FEATURES_DAILY;
  const pairs = pick(PAIRS[p.category].filter((s) => s !== p.slug)).slice(0, 4);
  const crumb = p.sport
    ? { href: '/koleksi/olahraga', label: 'Olahraga' }
    : p.category === 'sepatu' || p.category === 'aksesoris'
      ? { href: `/koleksi/${p.category}`, label: p.category === 'sepatu' ? 'Sepatu' : 'Aksesoris' }
      : p.gender === 'pria'
        ? { href: '/koleksi/pria', label: 'Pria' }
        : { href: '/koleksi/wanita', label: 'Wanita' };

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    image: `${site.url}${p.colors[0].image}`,
    brand: { '@type': 'Brand', name: site.name },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewCount },
    offers: { '@type': 'Offer', priceCurrency: 'IDR', price: p.price, availability: 'https://schema.org/InStock', url: `${site.url}/produk/${p.slug}` },
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="container-page py-5 text-[13px] text-subtle">
        <Link href="/" className="hover:underline">Beranda</Link> / <Link href={crumb.href} className="hover:underline">{crumb.label}</Link> /{' '}
        <span aria-current="page" className="text-ink">{p.name}</span>
      </nav>

      <ProductView product={p} />

      <section className="mt-24 bg-soft">
        <div className="container-page grid gap-10 py-16 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title}>
              <Icon name={f.icon} size={32} stroke={1.6} />
              <p className="cond mt-2.5 mb-1 text-2xl">{f.title}</p>
              <p className="text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {chart && (
        <section id="ukuran" className="container-page grid items-start gap-10 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
          <div>
            <h2 className="cond mb-3 text-5xl leading-none">{chart.title}</h2>
            <p className="mb-4 text-muted">{chart.how}</p>
            <p className="text-sm">
              Masih ragu?{' '}
              <a href={waLink(`Halo Gerak, saya mau tanya ukuran ${p.name}. Tinggi saya ... cm, berat ... kg.`)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                Tanya admin via WhatsApp
              </a>
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] border-collapse text-left">
              <caption className="sr-only">{chart.title}</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  {chart.head.filter(Boolean).map((h) => (
                    <th key={h} className="px-2 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chart.rows.map((r) => (
                  <tr key={r[0]} className="border-b border-line">
                    {r.filter((_, i) => chart.head[i]).map((v, i) => (
                      <td key={i} className={`px-2 py-3 ${i === 0 ? 'font-bold' : ''}`}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <Reviews rating={p.rating} count={p.reviewCount} reviews={reviewsFor(p.slug, p.sizes)} apparel={apparel} waHref={waLink(`Halo Gerak, saya mau kirim ulasan untuk ${p.name}:`)} />

      <section className="container-page py-24">
        <h2 className="cond mb-5 text-5xl leading-none">Lengkapi setnya</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {pairs.map((x) => (
            <div key={x.slug}>
              <Link href={`/produk/${x.slug}`} className="lift relative block aspect-square overflow-hidden bg-card">
                <Image src={x.colors[0].image} alt={x.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover object-[50%_45%]" />
              </Link>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                <span>
                  <Link href={`/produk/${x.slug}`} className="block font-semibold hover:underline">{x.name}</Link>
                  <span className="block font-bold">{rupiah(x.price)}</span>
                </span>
                <QuickAdd product={x} label="+ Tambah" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
    </>
  );
}
