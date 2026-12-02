import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { QuickAdd } from '@/components/QuickAdd';
import { Rail } from '@/components/Rail';
import { categories } from '@/content/catalog';
import { getProduct, pick, products } from '@/content/products';
import { fabricPoints, faqs, orderSteps, story, ugc, usps } from '@/content/site';
import { rupiah, waLink } from '@/lib/utils';
import { ActivityTiles, NewArrivals, NewsletterForm, ShopTheLook } from '@/sections/HomeInteractive';

export default function HomePage() {
  const linen = pick(['kemeja-linen', 'kulot', 'sneakers-kanvas', 'tas-tote']);
  const newest = [...products].sort((a, b) => b.addedAt.localeCompare(a.addedAt) || b.popularity - a.popularity);
  const best = pick(['kaos-katun', 'jeans-straight', 'hoodie-oversized', 'tas-tote']);
  const look = [
    { product: getProduct('kemeja-linen')!, colorIndex: 0 },
    { product: getProduct('jeans-straight')!, colorIndex: 0 },
    { product: getProduct('sneakers-kanvas')!, colorIndex: 0 },
  ];
  const dryfit = getProduct('kaos-lari-dryfit')!;

  return (
    <>
      <section className="container-page pt-12 pb-10 text-center sm:pt-[52px] sm:pb-11">
        <p className="hero-in mb-3.5 text-sm font-semibold">
          <span className="mr-2 inline-block size-2 animate-pulse rounded-full bg-accent" />
          Koleksi Linen sudah rilis
        </p>
        <h1 className="cond text-[clamp(3.5rem,10.5vw,8.5rem)] leading-[0.9]">Dibuat untuk bergerak</h1>
        <p style={{ '--d': 2 } as CSSProperties} className="hero-in mx-auto mt-4.5 max-w-[560px] text-[17px] text-muted">Pakaian harian buatan Bandung. Kaos, kemeja, outer, dan sepatu yang nyaman dari pagi sampai malam, dan tetap rapi setelah dicuci berkali-kali.</p>
      </section>

      <section className="grid gap-1.5 px-1.5 sm:grid-cols-2">
        {[
          { href: '/koleksi/wanita', label: 'Belanja wanita', image: '/images/hero-wanita.webp', alt: 'Wanita memakai kemeja oxford putih, jeans, dan tote hitam di studio abu muda' },
          { href: '/koleksi/pria', label: 'Belanja pria', image: '/images/hero-pria.webp', alt: 'Pria memakai jaket coach hitam, kaos putih, dan chino abu arang di studio abu muda' },
        ].map((t, i) => (
          <Link key={t.href} href={t.href} className="group relative flex aspect-[1200/1150] items-center justify-center overflow-hidden bg-photo sm:aspect-auto sm:h-[clamp(420px,47vw,680px)]">
            <Image src={t.image} alt={t.alt} fill priority={i === 0} sizes="(min-width: 640px) 50vw, 100vw" className="hero-zoom object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span style={{ '--d': 3 + i } as CSSProperties} className="hero-in cond relative bg-white px-7.5 py-3 text-[22px] transition-colors group-hover:bg-ink group-hover:text-white">{t.label}</span>
          </Link>
        ))}
      </section>

      <div data-reveal-stagger="" className="cond mt-1.5 flex flex-wrap justify-center gap-x-10 gap-y-1 bg-ink px-6 py-3.5 text-lg text-white sm:text-xl">
        {usps.map((u, i) => (
          <span key={u} className="flex items-center gap-10">
            {i > 0 && <span aria-hidden="true" className="hidden text-accent sm:inline">/</span>}
            {u}
          </span>
        ))}
      </div>

      <Rail className="pt-20 lg:pt-24" label="Kategori" title={<h2 className="cond text-4xl leading-none sm:text-5xl">Belanja menurut kategori</h2>}>
        {categories.map((c) => (
          <Link key={c.id} href={`/koleksi?kategori=${c.id}`} className="lift block w-[62vw] shrink-0 snap-start sm:w-[290px]">
            <div className="relative aspect-[4/5] overflow-hidden bg-card">
              <Image src={c.image} alt={c.name} fill sizes="290px" className="object-cover" />
            </div>
            <p className="cond mt-3 mb-0.5 text-[28px] leading-[1.1]">{c.name}</p>
            <p className="text-sm text-muted">{c.links}</p>
          </Link>
        ))}
      </Rail>

      <section className="container-page grid items-stretch gap-4 pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-24">
        <div className="relative flex aspect-[4/5] items-end bg-photo p-4 sm:p-6 lg:aspect-auto lg:min-h-[640px]">
          <Image src="/images/editorial-koleksi.webp" alt="Wanita berjalan di gang Bandung memakai kemeja linen zaitun, kulot hitam, dan sneakers kanvas putih" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div className="relative w-full max-w-[420px] bg-white p-6 sm:p-8">
            <span className="cond inline-block bg-accent px-2.5 py-0.5 text-[15px]">Koleksi Linen</span>
            <h2 data-reveal="" className="cond mt-3.5 mb-2.5 text-5xl leading-[0.92] sm:text-6xl">Adem dipakai seharian</h2>
            <p className="mb-5.5 text-muted">Kemeja linen, kulot, dan sneakers kanvas untuk cuaca tropis. Ringan, tidak gerah, dan gampang dipadukan.</p>
            <div className="flex items-center justify-between gap-4">
              <p className="text-lg font-bold">Mulai {rupiah(Math.min(...linen.map((s) => s.price)))}</p>
              <Link href="/koleksi/linen" className="btn min-h-11 bg-ink text-white hover:bg-black">Lihat koleksi</Link>
            </div>
          </div>
        </div>
        <div data-reveal-stagger="" className="grid grid-cols-2 gap-4">
          {linen.map((s) => (
            <Link key={s.slug} href={`/produk/${s.slug}`} className="lift group flex flex-col border border-[#e6e6e6] p-2.5 transition-colors hover:border-ink">
              <span className="relative block aspect-[4/5] overflow-hidden bg-card">
                <Image src={s.colors[0].image} alt={`${s.name} warna ${s.colors[0].name}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </span>
              <span className="mt-2.5 block text-sm font-semibold">{s.name}</span>
              <span className="block text-[13px] text-subtle">{s.colors.map((c) => c.name).join(' · ')}</span>
              <span className="mt-1 block font-bold">{rupiah(s.price)}</span>
            </Link>
          ))}
        </div>
      </section>

      <NewArrivals products={newest} />

      <section id="cerita" className="mt-24 bg-accent lg:mt-26">
        <div className="container-page py-18 lg:py-22">
          <div className="flex flex-wrap items-end gap-x-18 gap-y-8">
            <h2 data-reveal="" className="cond flex-[1.3_1_520px] text-[clamp(3rem,6.2vw,5.5rem)] leading-[0.92]">{story.title}</h2>
            <div className="flex-[1_1_380px]">
              <p className="mb-6 text-[17px]">{story.text}</p>
              <Link href="/koleksi" className="btn bg-ink px-7 text-xl text-white hover:bg-black">Lihat semua produk</Link>
            </div>
          </div>
          <div data-reveal-stagger="" className="mt-14 grid gap-8 sm:grid-cols-3">
            {story.stats.map((s) => (
              <div key={s.big} className="border-t-2 border-ink pt-4">
                <p className="cond text-5xl leading-none sm:text-[56px]">{s.big}</p>
                <p className="mt-1.5 font-semibold">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kain" className="bg-soft">
        <div className="container-page py-20 text-center lg:py-24">
          <p className="mb-2.5 text-sm font-semibold text-muted">Lini olahraga · Teknologi kain</p>
          <h2 data-reveal="" className="cond mb-2.5 text-5xl leading-[0.95] sm:text-[64px]">Kain yang ikut kerja keras</h2>
          <p className="mx-auto max-w-[520px] text-muted">Satu kaos, empat detail yang membuatnya beda dari kaos olahraga biasa.</p>
          <div className="relative mx-auto mt-10 max-w-[1100px] lg:h-[500px]">
            <Image src="/images/kain-dryfit.webp" alt="Kaos Lari DryFit" width={1000} height={1000} sizes="460px" className="mx-auto w-[min(80vw,460px)] lg:absolute lg:top-0 lg:left-1/2 lg:-translate-x-1/2" />
            <ol data-reveal-stagger="" className="mt-8 grid gap-6 text-left sm:grid-cols-2 lg:mt-0 lg:block">
              {fabricPoints.map((f, i) => {
                const right = i >= 2;
                const top = i % 2 === 0 ? 'lg:top-[70px]' : 'lg:top-[300px]';
                return (
                  <li key={f.title} className={`lg:absolute ${top} ${right ? 'lg:right-0 lg:flex-row-reverse' : 'lg:left-0 lg:text-right'} flex items-center`}>
                    <div className="lg:w-[230px]">
                      <p className="mb-1 font-bold">{f.title}</p>
                      <p className="text-sm text-muted">{f.text}</p>
                    </div>
                    <span aria-hidden="true" className={`hidden w-[120px] border-t-[1.5px] border-ink lg:block ${right ? 'mr-4' : 'ml-4'}`} />
                  </li>
                );
              })}
            </ol>
          </div>
          <Link href={`/produk/${dryfit.slug}`} className="mt-8 inline-block font-semibold underline underline-offset-4">Lihat Kaos Lari DryFit</Link>
        </div>
      </section>

      <ShopTheLook items={look} image="/images/set-akhir-pekan.webp" />

      <section className="container-page grid items-start gap-10 pt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:pt-28">
        <div>
          <h2 data-reveal="" className="cond mb-3.5 text-5xl leading-[0.92] sm:text-[64px]">Paling laris minggu ini</h2>
          <p className="mb-7 max-w-[360px] text-muted">Empat produk yang paling sering dipesan ulang oleh pelanggan kami.</p>
          <Link href="/koleksi" className="btn border border-ink hover:bg-ink hover:text-white">Lihat semua terlaris</Link>
        </div>
        <ol data-reveal-stagger="">
          {best.map((b, i) => (
            <li key={b.slug} className="flex items-center gap-4 border-b border-line py-3.5 sm:gap-6">
              <span className="cond w-10 shrink-0 text-4xl leading-none text-accent-ink sm:w-16 sm:text-[56px]">{String(i + 1).padStart(2, '0')}</span>
              <Link href={`/produk/${b.slug}`} className="relative h-[108px] w-[88px] shrink-0 bg-card">
                <Image src={b.colors[0].image} alt="" fill sizes="88px" className="object-cover" />
              </Link>
              <span className="min-w-0 flex-1">
                <Link href={`/produk/${b.slug}`} className="block font-semibold hover:underline sm:text-base">{b.name} {b.colors[0].name}</Link>
                <span className="block text-[13px] text-subtle">{b.fit} · ★ {b.rating.toFixed(1)}</span>
                <span className="mt-1 block font-bold">{rupiah(b.price)}</span>
              </span>
              <QuickAdd product={b} className="hidden sm:block" />
              <QuickAdd product={b} label="+" className="size-11 px-0 text-lg sm:hidden" />
            </li>
          ))}
        </ol>
      </section>

      <ActivityTiles />

      <section id="gerak-bareng" className="container-page pt-24 lg:pt-28">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2 data-reveal="" className="cond text-4xl leading-none sm:text-5xl">#GerakBareng</h2>
          <p className="text-muted">Tandai @gerak di Instagram, fotomu bisa muncul di sini.</p>
        </div>
        <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-4 lg:grid-rows-[230px_230px]">
          <figure className="relative col-span-2 aspect-[1280/940] bg-photo lg:row-span-2 lg:aspect-auto">
            <Image src={ugc.big.image} alt={ugc.big.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <figcaption className="absolute bottom-3 left-3 bg-white/90 px-2.5 py-1.5 text-[13px]">{ugc.big.handle}</figcaption>
          </figure>
          <Quote q={ugc.quotes[0]} />
          {ugc.small.map((s) => (
            <figure key={s.handle} className="relative aspect-[640/470] bg-photo lg:aspect-auto">
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              <figcaption className="absolute bottom-2.5 left-2.5 bg-white/90 px-2 py-1 text-[12px]">{s.handle}</figcaption>
            </figure>
          ))}
          <Quote q={ugc.quotes[1]} />
        </div>
      </section>

      <section className="container-page grid items-start gap-12 py-24 lg:grid-cols-2 lg:gap-14 lg:py-28">
        <div id="cara-pesan" className="border-2 border-ink p-6 sm:p-9">
          <h2 data-reveal="" className="cond mb-5 text-4xl leading-none sm:text-[44px]">Cara pesan</h2>
          <ol data-reveal-stagger="" className="mb-7 grid gap-4">
            {orderSteps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="cond text-[28px] leading-none text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <a href={waLink('Halo Gerak, saya mau tanya soal produk dan ukuran.')} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white hover:bg-black">
            <Icon name="whatsapp" size={20} /> Tanya admin via WhatsApp
          </a>
        </div>
        <div id="faq">
          <h2 data-reveal="" className="cond mb-3 text-4xl leading-none sm:text-[44px]">Pertanyaan umum</h2>
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line py-4">
              <summary className="flex cursor-pointer justify-between gap-4 font-semibold">
                {f.q}
                <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2.5 text-muted">{f.a}</p>
            </details>
          ))}
          <p className="mt-4.5 text-sm text-muted">
            Bingung ukuran? <Link href="/produk/kaos-katun#ukuran" className="font-semibold text-ink underline underline-offset-4">Lihat panduan ukuran</Link>
          </p>
        </div>
      </section>

      <section className="bg-accent">
        <div className="container-page flex flex-wrap items-center justify-between gap-7 py-16">
          <div>
            <h2 data-reveal="" className="cond mb-1.5 text-5xl leading-[0.95] sm:text-[56px]">Baru di Gerak? Diskon 10%</h2>
            <p className="text-base">Daftar untuk dapat kode diskon pesanan pertama dan kabar rilis terbaru.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}

function Quote({ q }: { q: { text: string; by: string } }) {
  return (
    <figure className="col-span-2 flex flex-col justify-between gap-4 border border-line p-6 sm:col-span-1">
      <blockquote>
        <span className="tracking-[2px] text-accent-ink" aria-label="5 dari 5 bintang">★★★★★</span>
        <p className="mt-1">“{q.text}”</p>
      </blockquote>
      <figcaption className="text-[13px] text-subtle">{q.by}</figcaption>
    </figure>
  );
}
