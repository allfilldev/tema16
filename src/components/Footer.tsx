import Link from 'next/link';
import { site } from '@/content/site';
import { Logo } from './Logo';

const cols = [
  {
    title: 'Belanja',
    links: [
      { label: 'Wanita', href: '/koleksi/wanita' },
      { label: 'Pria', href: '/koleksi/pria' },
      { label: 'Aksesoris', href: '/koleksi/aksesoris' },
      { label: 'Sepatu', href: '/koleksi/sepatu' },
      { label: 'Olahraga', href: '/koleksi/olahraga' },
      { label: 'Sale', href: '/koleksi/sale' },
    ],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'Cara pesan', href: '/#cara-pesan' },
      { label: 'Panduan ukuran', href: '/produk/kaos-katun#ukuran' },
      { label: 'Tukar dan retur', href: '/#faq' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Gerak',
    links: [
      { label: 'Cerita kami', href: '/#cerita' },
      { label: 'Koleksi Linen', href: '/koleksi/linen' },
      { label: 'Komunitas', href: '/#gerak-bareng' },
    ],
  },
];

export function Footer() {
  const c = site.contact;
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page flex flex-wrap justify-between gap-x-12 gap-y-10 pt-14 pb-8">
        <div className="max-w-80 basis-full sm:basis-auto">
          <Logo className="h-[42px]" />
          <p className="mt-3.5 mb-4 text-subtle">Pakaian harian buatan Bandung, dikirim ke seluruh Indonesia.</p>
          <a href={c.instagram} target="_blank" rel="noopener noreferrer" className="text-[13px] text-subtle hover:text-ink hover:underline">
            Instagram {c.instagramHandle}
          </a>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <p className="cond mb-2.5 text-lg">{col.title}</p>
            <ul className="space-y-1.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-subtle hover:text-ink hover:underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="max-w-70">
          <p className="cond mb-2.5 text-lg">Hubungi kami</p>
          <ul className="space-y-1.5 text-subtle">
            <li><a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">WhatsApp {c.whatsappDisplay}</a></li>
            <li><a href={`mailto:${c.email}`} className="hover:text-ink hover:underline">{c.email}</a></li>
            <li><a href={c.maps} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">{c.address}</a></li>
            <li>{c.hours}</li>
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-wrap justify-between gap-3 border-t border-line pt-5 pb-7 text-[13px] text-subtle">
        <span>© 2027 Gerak</span>
        <span>Transfer bank · QRIS · GoPay · OVO · ShopeePay</span>
      </div>
    </footer>
  );
}
