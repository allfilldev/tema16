'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { Icon } from '@/components/Icon';
import { payments, provinces, shipping, site } from '@/content/site';
import { cn, rupiah, waLink } from '@/lib/utils';

const fld = 'h-12 w-full border border-field bg-white px-3.5 placeholder:text-faint focus:border-ink focus:outline-none';
const lbl = 'mb-1.5 block text-sm font-semibold';

type Form = { nama: string; wa: string; email: string; prov: string; kota: string; kec: string; pos: string; alamat: string; catatan: string; hadiah: boolean };

export function CheckoutView() {
  const { items, ready, subtotal, discount, promo, count } = useCart();
  const [f, setF] = useState<Form>({ nama: '', wa: '', email: '', prov: 'Jawa Barat', kota: '', kec: '', pos: '', alamat: '', catatan: '', hadiah: false });
  const [ship, setShip] = useState(shipping[0].id);
  const [pay, setPay] = useState(payments[0].id);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value });

  if (!ready) return <div className="min-h-[60vh]" />;
  if (!items.length)
    return (
      <section className="container-page py-24 text-center">
        <p className="cond mb-2 text-[40px]">Keranjangmu kosong</p>
        <p className="mb-6 text-muted">Tambahkan produk dulu sebelum checkout.</p>
        <Link href="/koleksi" className="btn bg-ink px-7 text-xl text-white">Belanja sekarang</Link>
      </section>
    );

  const freeReg = subtotal >= site.freeShipping;
  const shipOpt = shipping.find((s) => s.id === ship)!;
  const payOpt = payments.find((p) => p.id === pay)!;
  // Reguler gratis di atas batas; di bawahnya ongkir dihitung admin sesuai kota.
  const shipCost = shipOpt.id === 'reguler' ? 0 : shipOpt.price;
  const shipText = shipOpt.id === 'reguler' ? (freeReg ? 'Gratis' : 'Dihitung admin') : rupiah(shipOpt.price);
  const total = subtotal - discount + shipCost;

  const message = [
    'Halo Gerak, saya mau pesan:',
    ...items.map((it, i) => `${i + 1}. ${it.name} (${it.color}, ${it.size}) x${it.qty} = ${rupiah(it.price * it.qty)}`),
    '',
    `Subtotal: ${rupiah(subtotal)}`,
    ...(promo ? [`Kode promo: ${site.promo.code} (-${rupiah(discount)})`] : []),
    `Pengiriman: ${shipOpt.label} (${shipText})`,
    `Pembayaran: ${payOpt.label}`,
    `Total: ${rupiah(total)}${shipOpt.id === 'reguler' && !freeReg ? ' + ongkir' : ''}`,
    '',
    `Nama: ${f.nama || '(belum diisi)'}`,
    `WhatsApp: ${f.wa ? `+62${f.wa.replace(/^0+/, '').replace(/\D/g, '')}` : '(belum diisi)'}`,
    ...(f.email ? [`Email: ${f.email}`] : []),
    `Alamat: ${[f.alamat, f.kec, f.kota, f.prov, f.pos].filter(Boolean).join(', ') || '(belum diisi)'}`,
    ...(f.catatan ? [`Catatan kurir: ${f.catatan}`] : []),
    ...(f.hadiah ? ['Kirim sebagai hadiah, tanpa nota harga di paket.'] : []),
  ].join('\n');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <ol aria-label="Langkah checkout" className="container-page flex flex-wrap items-center gap-x-4 gap-y-2 py-7 text-sm font-semibold">
        <li className="flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-full bg-ink text-white"><Icon name="check" size={16} stroke={2.4} /></span>Keranjang</li>
        <li aria-hidden="true" className="hidden w-16 border-t border-ink sm:block" />
        <li aria-current="step" className="flex items-center gap-2"><span className="flex size-7 items-center justify-center rounded-full border border-ink bg-accent">2</span>Data pengiriman</li>
        <li aria-hidden="true" className="hidden w-16 border-t border-field sm:block" />
        <li className="flex items-center gap-2 text-faint"><span className="flex size-7 items-center justify-center rounded-full border border-field">3</span>Konfirmasi via WhatsApp</li>
      </ol>

      <form onSubmit={submit} className="container-page grid items-start gap-12 pt-2 pb-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
        <div className="grid gap-11">
          <fieldset>
            <legend className="cond mb-4 text-[30px]">1. Kontak</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="nama" className={lbl}>Nama lengkap</label><input id="nama" required value={f.nama} onChange={set('nama')} placeholder="Nama penerima" autoComplete="name" className={fld} /></div>
              <div>
                <label htmlFor="wa" className={lbl}>Nomor WhatsApp</label>
                <div className="flex">
                  <span className="flex h-12 items-center border border-r-0 border-field bg-soft px-3 font-semibold">+62</span>
                  <input id="wa" required type="tel" inputMode="tel" value={f.wa} onChange={set('wa')} placeholder="812 3456 7890" autoComplete="tel-national" className={fld} />
                </div>
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="email" className={lbl}>Email <span className="font-normal text-subtle">(opsional, untuk nota)</span></label>
              <input id="email" type="email" value={f.email} onChange={set('email')} placeholder="nama@email.com" autoComplete="email" className={fld} />
            </div>
          </fieldset>

          <fieldset>
            <legend className="cond mb-4 text-[30px]">2. Alamat pengiriman</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="prov" className={lbl}>Provinsi</label>
                <select id="prov" value={f.prov} onChange={set('prov')} autoComplete="address-level1" className={fld}>
                  {provinces.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div><label htmlFor="kota" className={lbl}>Kota atau kabupaten</label><input id="kota" required value={f.kota} onChange={set('kota')} placeholder="Kota Bandung" autoComplete="address-level2" className={fld} /></div>
              <div><label htmlFor="kec" className={lbl}>Kecamatan</label><input id="kec" required value={f.kec} onChange={set('kec')} placeholder="Coblong" className={fld} /></div>
              <div><label htmlFor="pos" className={lbl}>Kode pos</label><input id="pos" inputMode="numeric" value={f.pos} onChange={set('pos')} placeholder="40132" autoComplete="postal-code" className={fld} /></div>
            </div>
            <div className="mt-4">
              <label htmlFor="alamat" className={lbl}>Alamat lengkap</label>
              <textarea id="alamat" required rows={3} value={f.alamat} onChange={set('alamat')} placeholder="Nama jalan, nomor rumah, RT/RW, patokan" autoComplete="street-address" className={cn(fld, 'h-auto resize-y py-3')} />
            </div>
            <div className="mt-4">
              <label htmlFor="catatan" className={lbl}>Catatan untuk kurir <span className="font-normal text-subtle">(opsional)</span></label>
              <input id="catatan" value={f.catatan} onChange={set('catatan')} placeholder="Contoh: titip ke satpam" className={fld} />
            </div>
            <label className="mt-3.5 flex items-center gap-2.5 text-sm">
              <input type="checkbox" checked={f.hadiah} onChange={set('hadiah')} className="size-[18px] accent-ink" />
              Kirim sebagai hadiah, tanpa nota harga di paket
            </label>
          </fieldset>

          <fieldset>
            <legend className="cond mb-4 text-[30px]">3. Pengiriman</legend>
            <div className="grid gap-2.5">
              {shipping.map((o) => (
                <Radio key={o.id} name="kirim" checked={ship === o.id} onChange={() => setShip(o.id)} label={o.label} note={o.note}
                  right={o.id === 'reguler' ? (freeReg ? 'Gratis' : 'Dihitung admin') : rupiah(o.price)} />
              ))}
            </div>
            {!freeReg && <p className="mt-3 text-[13px] text-muted">Belanja {rupiah(site.freeShipping)} atau lebih untuk gratis ongkir reguler.</p>}
          </fieldset>

          <fieldset>
            <legend className="cond mb-4 text-[30px]">4. Pembayaran</legend>
            <div className="grid gap-2.5">
              {payments.map((o) => (
                <Radio key={o.id} name="bayar" checked={pay === o.id} onChange={() => setPay(o.id)} label={o.label} note={o.note} />
              ))}
            </div>
            <p className="mt-3 text-[13px] text-muted">Nomor rekening atau kode QRIS dikirim admin setelah pesanan dikonfirmasi. Kamu belum membayar apa pun di halaman ini.</p>
          </fieldset>
        </div>

        <aside aria-label="Ringkasan pesanan" className="bg-soft p-6 sm:p-7 lg:sticky lg:top-6">
          <h2 className="cond mb-4 text-[30px] leading-none">Pesananmu ({count} item)</h2>
          <ul>
            {items.map((it) => (
              <li key={it.key} className="flex items-center gap-3.5 py-2.5">
                <span className="relative h-[78px] w-16 shrink-0 bg-white">
                  <Image src={it.image} alt="" fill sizes="64px" className="object-cover" />
                  <span className="absolute -top-2 -right-2 flex size-[22px] items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{it.qty}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{it.name}</span>
                  <span className="block text-[13px] text-subtle">{it.color} · {it.size}</span>
                </span>
                <span className="font-bold">{rupiah(it.price * it.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 grid gap-2.5 border-t border-line-2 pt-4">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{rupiah(subtotal)}</dd></div>
            {promo && <div className="flex justify-between"><dt>Diskon {site.promo.code}</dt><dd className="text-accent-ink">-{rupiah(discount)}</dd></div>}
            <div className="flex justify-between"><dt>Ongkir ({shipOpt.label})</dt><dd>{shipText}</dd></div>
          </dl>
          <div className="mt-4 flex items-baseline justify-between border-t border-ink pt-4">
            <span className="font-bold">Total</span>
            <strong className="text-[26px]">{rupiah(total)}</strong>
          </div>
          {!promo && (
            <p className="mt-3 text-[13px] text-muted">
              Punya kode promo? <Link href="/keranjang" className="font-semibold text-ink underline">Pakai di keranjang</Link>
            </p>
          )}

          <p className="mt-6 mb-2 text-sm font-semibold">Pratinjau pesan ke admin</p>
          <div className="max-h-72 overflow-y-auto border border-line-2 bg-white p-4 text-sm leading-relaxed whitespace-pre-line">{message}</div>

          <button type="submit" className="btn mt-4.5 h-[58px] w-full bg-ink text-[22px] text-white hover:bg-black">
            <Icon name="whatsapp" size={22} /> Kirim pesanan via WhatsApp
          </button>
          <p className="mt-3 text-[13px] text-muted">Pesan di atas terkirim ke WhatsApp admin Gerak. Admin membalas dengan total akhir dan cara bayar, {site.contact.hours}.</p>
        </aside>
      </form>
    </>
  );
}

function Radio({ name, checked, onChange, label, note, right }: { name: string; checked: boolean; onChange: () => void; label: string; note: string; right?: string }) {
  return (
    <label className={cn('flex cursor-pointer items-center gap-3.5 bg-white px-4.5 py-4', checked ? 'border-2 border-ink' : 'border border-line-2 hover:border-ink')}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="size-[18px] shrink-0 accent-ink" />
      <span className="flex-1">
        <span className="block font-bold">{label}</span>
        <span className="block text-[13px] text-subtle">{note}</span>
      </span>
      {right && <span className="font-bold">{right}</span>}
    </label>
  );
}
