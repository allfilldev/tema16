import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export default function NotFound() {
  return (
    <>
    <Header />
    <section className="container-page py-28 text-center">
      <p className="mb-3 text-sm font-semibold text-subtle">404</p>
      <h1 className="cond mb-4 text-5xl sm:text-6xl">Halaman tidak ditemukan</h1>
      <p className="mb-8 text-muted">Mungkin produk ini sudah habis atau tautannya berubah.</p>
      <Link href="/koleksi" className="btn bg-ink text-white">Lihat koleksi</Link>
    </section>
    <Footer />
    </>
  );
}
