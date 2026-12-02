'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/content/site';
import { cn } from '@/lib/utils';
import { useCart } from './CartProvider';
import { Icon } from './Icon';
import { Logo } from './Logo';

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, ready, wishlist } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (href: string) => (href === '/koleksi' ? pathname === '/koleksi' : pathname.startsWith(href));

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/koleksi?q=${encodeURIComponent(term)}` : '/koleksi');
  };

  return (
    <div className="sticky top-0 z-40">
      <div className="cond bg-accent px-4 py-2 text-center text-[13px] sm:text-[15px]">
        <span className="hidden sm:inline">{site.announcement}</span>
        <span className="sm:hidden">{site.announcementShort}</span>
      </div>
      <header className="border-b border-[#e6e6e6] bg-white">
        <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 lg:h-[72px]">
          <div className="flex items-center">
            <button type="button" aria-label="Buka menu" onClick={() => setMenuOpen(true)} className="-ml-2.5 inline-flex size-11 items-center justify-center lg:hidden">
              <Icon name="menu" size={22} stroke={2} />
            </button>
            <nav aria-label="Navigasi utama" className="hidden gap-5 text-[15px] leading-6 font-bold tracking-[0.01em] lg:flex xl:gap-7 xl:text-[17px]">
              {nav.map((n) => (
                <Link
                  key={n.id}
                  href={n.href}
                  aria-current={isActive(n.href) ? 'page' : undefined}
                  className={cn('border-b-[3px] pt-6 pb-[21px]', isActive(n.href) ? 'border-ink' : 'border-transparent hover:border-line-2', n.id === 'sale' ? 'text-accent-ink' : !isActive(n.href) && 'text-ink/85 hover:text-ink')}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <Logo priority className="h-9 sm:h-[38px] lg:h-[42px]" />
          <div className="flex items-center justify-end gap-0.5">
            <button type="button" aria-label="Cari produk" aria-expanded={searchOpen} onClick={() => setSearchOpen((v) => !v)} className="inline-flex size-11 items-center justify-center">
              <Icon name="search" size={22} stroke={2} />
            </button>
            <Link href="/koleksi?favorit=1" aria-label={`Wishlist, ${wishlist.length} produk`} className="relative hidden size-11 items-center justify-center sm:inline-flex">
              <Icon name="heart" size={22} stroke={2} />
              {ready && wishlist.length > 0 && <span className="absolute top-2 right-2 size-2 rounded-full bg-accent" />}
            </Link>
            <Link href="/keranjang" aria-label={ready && count ? `Keranjang, ${count} item` : 'Keranjang'} className="relative inline-flex size-11 items-center justify-center">
              <Icon name="bag" size={22} stroke={2} />
              {ready && count > 0 && (
                <span key={count} className="cart-bump absolute top-0.5 right-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-extrabold">{count}</span>
              )}
            </Link>
          </div>
        </div>
        {searchOpen && (
          <form role="search" onSubmit={submitSearch} className="border-t border-line">
            <div className="container-page flex items-center gap-3 py-3">
              <label htmlFor="cari" className="sr-only">Cari produk</label>
              <input
                ref={searchRef}
                id="cari"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari kaos, kemeja, sneakers..."
                className="h-12 flex-1 border border-field px-4 focus:border-ink focus:outline-none"
              />
              <button type="submit" className="btn bg-ink text-white">Cari</button>
            </div>
          </form>
        )}
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Tutup menu" onClick={() => setMenuOpen(false)} className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-y-0 left-0 flex w-[min(86vw,360px)] flex-col bg-white">
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Logo className="h-9" />
              <button type="button" aria-label="Tutup menu" onClick={() => setMenuOpen(false)} className="-mr-2 inline-flex size-11 items-center justify-center">
                <Icon name="close" size={22} stroke={2} />
              </button>
            </div>
            <nav aria-label="Navigasi utama" className="flex flex-col px-5 py-4">
              <Link href="/" className="cond border-b border-line py-3.5 text-3xl">Beranda</Link>
              {nav.map((n) => (
                <Link key={n.id} href={n.href} className={cn('cond border-b border-line py-3.5 text-3xl', n.id === 'sale' && 'text-accent-ink')}>
                  {n.label}
                </Link>
              ))}
              <Link href="/koleksi" className="cond border-b border-line py-3.5 text-3xl">Semua produk</Link>
            </nav>
            <div className="mt-auto space-y-1 border-t border-line px-5 py-5 text-sm text-subtle">
              <p>WhatsApp {site.contact.whatsappDisplay}</p>
              <p>{site.contact.hours}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
