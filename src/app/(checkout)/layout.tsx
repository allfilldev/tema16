import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { ShowcaseCTA } from '@/components/ShowcaseCTA';
import { site } from '@/content/site';

/** Checkout memakai header dan footer ringkas supaya fokus ke pengisian data. */
export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-line">
        <div className="container-page grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-3">
          <Logo priority className="h-9 sm:h-[38px]" />
          <p className="cond text-2xl sm:text-[26px]">Checkout</p>
          <Link href="/keranjang" className="justify-self-end text-sm font-semibold hover:underline">
            <span className="hidden sm:inline">Kembali ke keranjang</span>
            <span className="sm:hidden">Keranjang</span>
          </Link>
        </div>
      </header>
      <main id="konten">{children}</main>
      <footer className="border-t border-line">
        <div className="container-page flex flex-wrap justify-between gap-3 py-5.5 text-[13px] text-subtle">
          <span>© 2027 Gerak</span>
          <span>Tukar dan retur · Bantuan · WhatsApp {site.contact.whatsappDisplay}</span>
        </div>
      </footer>
      <ShowcaseCTA />
    </>
  );
}
