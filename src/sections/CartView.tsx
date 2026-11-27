'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { QtyInput } from '@/components/QtyInput';
import { ShipProgress } from '@/components/ShipProgress';
import { site } from '@/content/site';
import { rupiah } from '@/lib/utils';

export function CartView() {
  const { items, ready, count, subtotal, discount, promo, setPromo, setQty, remove, toggleWish, wishlist } = useCart();
  const [code, setCode] = useState(site.promo.code);
  const [codeError, setCodeError] = useState(false);

  if (!ready) return <div className="min-h-[50vh]" />;

  const applyPromo = () => {
    if (promo) {
      setPromo(false);
      return;
    }
    if (code.trim().toUpperCase() === site.promo.code) {
      setPromo(true);
      setCodeError(false);
    } else setCodeError(true);
  };

  return (
    <>
      <section className="container-page pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="cond text-5xl leading-[0.95] sm:text-[64px]">
            Keranjang <span className="text-[32px] text-subtle">({count} item)</span>
          </h1>
          <Link href="/koleksi" className="font-semibold underline-offset-4 hover:underline">Lanjut belanja</Link>
        </div>
        {items.length > 0 && <ShipProgress subtotal={subtotal} className="mt-5 border border-line px-5 py-4" />}
      </section>

      {!items.length ? (
        <section className="container-page py-18 text-center">
          <p className="cond mb-2 text-[40px]">Keranjangmu kosong</p>
          <p className="mb-6 text-muted">Mulai dari koleksi baru, atau lihat produk yang paling laris minggu ini.</p>
          <Link href="/koleksi" className="btn bg-ink px-7 text-xl text-white hover:bg-black">Belanja sekarang</Link>
        </section>
      ) : (
        <section className="container-page grid items-start gap-12 pt-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <ul>
              {items.map((it) => (
                <li key={it.key} className="flex gap-4 border-b border-line py-6 sm:gap-5">
                  <Link href={`/produk/${it.slug}`} className="relative h-[125px] w-[100px] shrink-0 bg-card sm:h-[150px] sm:w-[120px]">
                    <Image src={it.image} alt={it.name} fill sizes="120px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link href={`/produk/${it.slug}`} className="font-bold hover:underline sm:text-[17px]">{it.name}</Link>
                        <p className="mt-0.5 text-sm text-subtle">
                          {it.color} · {it.size} ·{' '}
                          <Link href={`/produk/${it.slug}`} className="font-semibold text-ink underline-offset-2 hover:underline">Ubah</Link>
                        </p>
                        <p className="mt-1.5 text-sm">
                          {rupiah(it.price)} {it.compareAt && <s className="text-faint">{rupiah(it.compareAt)}</s>}
                        </p>
                      </div>
                      <strong className="whitespace-nowrap sm:text-[17px]">{rupiah(it.price * it.qty)}</strong>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                      <QtyInput value={it.qty} onChange={(q) => setQty(it.key, q)} label={it.name} />
                      <button type="button" onClick={() => remove(it.key)} className="py-2.5 text-sm font-semibold underline">Hapus</button>
                      {!wishlist.includes(it.slug) && (
                        <button type="button" onClick={() => toggleWish(it.slug)} className="py-2.5 text-sm text-subtle hover:text-ink">Simpan ke wishlist</button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-subtle">Barang di keranjang belum dipesan. Stok ukuran bisa habis sewaktu-waktu.</p>
          </div>

          <div className="lg:sticky lg:top-[130px]">
            <div className="bg-soft p-6 sm:p-7">
              <h2 className="cond mb-4.5 text-[30px] leading-none">Ringkasan</h2>
              <label htmlFor="promo" className="mb-1.5 block text-sm font-semibold">Kode promo</label>
              <div className="mb-2 flex gap-1.5">
                <input
                  id="promo"
                  value={code}
                  disabled={promo}
                  onChange={(e) => setCode(e.target.value)}
                  className="h-[46px] min-w-0 flex-1 border border-field bg-white px-3.5 uppercase disabled:text-subtle"
                />
                <button type="button" onClick={applyPromo} className="btn h-[46px] min-h-0 bg-ink px-5 text-white">{promo ? 'Hapus' : 'Pakai'}</button>
              </div>
              {promo && <p className="mb-2 text-[13px] font-semibold">{site.promo.code} dipakai, hemat {site.promo.percent}% untuk pesanan pertama.</p>}
              {codeError && <p role="alert" className="mb-2 text-[13px] font-semibold text-accent-ink">Kode tidak dikenal. Coba {site.promo.code}.</p>}
              <dl className="mt-4 grid gap-2.5 border-t border-line-2 pt-4">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{rupiah(subtotal)}</dd></div>
                <div className="flex justify-between"><dt>Diskon</dt><dd className="text-accent-ink">{discount ? `-${rupiah(discount)}` : 'Rp0'}</dd></div>
                <div className="flex justify-between"><dt>Ongkir</dt><dd>{subtotal >= site.freeShipping ? 'Gratis reguler' : 'Dihitung saat checkout'}</dd></div>
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t border-ink pt-4">
                <span className="font-bold">Total</span>
                <strong className="text-2xl">{rupiah(subtotal - discount)}</strong>
              </div>
              <Link href="/checkout" className="btn mt-5 h-14 w-full bg-ink text-[22px] text-white hover:bg-black">Lanjut ke checkout</Link>
              <p className="mt-3 text-[13px] text-muted">Pesanan dikirim ke admin lewat WhatsApp. Admin membalas dengan total akhir dan cara bayar.</p>
            </div>
            <ul className="mt-4 grid gap-1.5 text-sm">
              <li>Bayar dengan transfer bank, QRIS, GoPay, OVO, atau ShopeePay</li>
              <li>Tukar ukuran gratis dalam 14 hari</li>
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
