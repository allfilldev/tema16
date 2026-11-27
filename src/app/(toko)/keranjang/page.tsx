import type { Metadata } from 'next';
import Image from 'next/image';
import { QuickAdd } from '@/components/QuickAdd';
import { pick } from '@/content/products';
import { rupiah } from '@/lib/utils';
import { CartView } from '@/sections/CartView';

export const metadata: Metadata = { title: 'Keranjang', robots: { index: false } };

export default function KeranjangPage() {
  const extras = pick(['tas-tote', 'topi-baseball', 'sneakers-kanvas', 'kaos-katun']);
  return (
    <>
      <CartView />
      <section className="container-page py-24">
        <h2 className="cond mb-5 text-4xl leading-none sm:text-[44px]">Sering dibeli bersamaan</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {extras.map((e) => (
            <div key={e.slug} className="flex items-center gap-3.5 border border-[#e6e6e6] p-2.5">
              <span className="relative h-[108px] w-[88px] shrink-0 bg-card">
                <Image src={e.colors[0].image} alt="" fill sizes="88px" className="object-cover" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold">{e.name}</span>
                <span className="mt-0.5 mb-2 block font-bold">{rupiah(e.price)}</span>
                <QuickAdd product={e} label="+ Tambah" className="px-3 py-1.5 text-[13px]" />
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
