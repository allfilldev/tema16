import { isOnSale, products } from './products';
import type { CategoryId, Product, SizeChartId } from './types';

export type Collection = {
  slug: string;
  title: string;
  intro: string;
  filter: (p: Product) => boolean;
};

export const collections: Collection[] = [
  {
    slug: 'semua',
    title: 'Semua produk',
    intro: 'Kaos, kemeja, outer, celana, sepatu, dan aksesoris untuk dipakai setiap hari, plus lini olahraga.',
    filter: () => true,
  },
  {
    slug: 'wanita',
    title: 'Wanita',
    intro: 'Kaos, blus, cardigan, kulot, dan jeans yang gampang dipadukan untuk kerja, akhir pekan, dan olahraga.',
    filter: (p) => p.gender !== 'pria' && p.category !== 'aksesoris' && p.category !== 'sepatu',
  },
  {
    slug: 'pria',
    title: 'Pria',
    intro: 'Kaos, kemeja, jaket, chino, dan jeans yang rapi dipakai dari kantor sampai nongkrong.',
    filter: (p) => p.gender !== 'wanita' && p.category !== 'aksesoris' && p.category !== 'sepatu',
  },
  {
    slug: 'sepatu',
    title: 'Sepatu',
    intro: 'Sneakers kanvas, sepatu lari, dan sandal slide untuk melengkapi outfit harian.',
    filter: (p) => p.category === 'sepatu',
  },
  {
    slug: 'aksesoris',
    title: 'Aksesoris',
    intro: 'Topi, tote, dan ransel untuk dibawa setiap hari.',
    filter: (p) => p.category === 'aksesoris',
  },
  {
    slug: 'linen',
    title: 'Koleksi Linen',
    intro: 'Kemeja linen, kulot, sneakers kanvas, dan tote. Adem dipakai seharian di cuaca tropis.',
    filter: (p) => !!p.linen,
  },
  {
    slug: 'olahraga',
    title: 'Olahraga',
    intro: 'Kaos DryFit, sports bra, legging, jaket, dan sepatu lari. Ringan, cepat kering, dan tidak menerawang.',
    filter: (p) => !!p.sport,
  },
  {
    slug: 'sale',
    title: 'Sale',
    intro: 'Harga turun untuk produk pilihan, selama stok masih ada.',
    filter: isOnSale,
  },
];

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const collectionHref = (slug: string) => (slug === 'semua' ? '/koleksi' : `/koleksi/${slug}`);
export const collectionProducts = (c: Collection) => products.filter(c.filter);

export const categories: { id: CategoryId; name: string; links: string; image: string }[] = [
  { id: 'kaos', name: 'Kaos', links: 'Wanita · Pria', image: '/images/produk/kaos-katun-hitam.webp' },
  { id: 'kemeja', name: 'Kemeja', links: 'Wanita · Pria', image: '/images/produk/kemeja-oxford-putih.webp' },
  { id: 'outer', name: 'Outer', links: 'Hoodie · Cardigan · Jaket', image: '/images/produk/jaket-denim-indigo.webp' },
  { id: 'celana', name: 'Celana', links: 'Jeans · Chino · Kulot', image: '/images/produk/jeans-straight-indigo.webp' },
  { id: 'sepatu', name: 'Sepatu', links: 'Sneakers · Sandal', image: '/images/produk/sneakers-kanvas-putih.webp' },
  { id: 'aksesoris', name: 'Aksesoris', links: 'Tas · Topi', image: '/images/produk/tas-ransel-hitam.webp' },
];

export const sortOptions = [
  { id: 'relevan', label: 'Paling relevan' },
  { id: 'terbaru', label: 'Terbaru' },
  { id: 'termurah', label: 'Harga terendah' },
  { id: 'termahal', label: 'Harga tertinggi' },
  { id: 'rating', label: 'Rating tertinggi' },
] as const;

export type SortId = (typeof sortOptions)[number]['id'];

export const sortProducts = (list: Product[], sort: SortId) => {
  const l = [...list];
  if (sort === 'terbaru') return l.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  if (sort === 'termurah') return l.sort((a, b) => a.price - b.price);
  if (sort === 'termahal') return l.sort((a, b) => b.price - a.price);
  if (sort === 'rating') return l.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  return l.sort((a, b) => b.popularity - a.popularity);
};

export const filterColors = [
  { name: 'Hitam', hex: '#151515' },
  { name: 'Putih', hex: '#F4F4F4' },
  { name: 'Abu', hex: '#8A8F95' },
  { name: 'Abu arang', hex: '#3E4045' },
  { name: 'Indigo', hex: '#2B2F7A' },
  { name: 'Zaitun', hex: '#5E6B4E' },
  { name: 'Oranye', hex: '#FF4B12' },
];

export const filterSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '39', '40', '41', '42', '43', '44', 'All size'];

/** Panduan ukuran (cm), dipilih lewat `sizeChart` di produk. */
export const sizeCharts: Record<SizeChartId, { title: string; how: string; head: string[]; rows: string[][] }> = {
  atasan: {
    title: 'Panduan ukuran atasan',
    how: 'Ukur lebar dada dari ketiak kiri ke kanan saat pakaian dibentangkan. Kalau di antara dua ukuran, pilih yang lebih besar.',
    head: ['Ukuran', 'Lebar dada', 'Panjang badan', 'Cocok untuk tinggi'],
    rows: [
      ['XS', '44 cm', '62 cm', '150 sampai 155 cm'],
      ['S', '46 cm', '64 cm', '155 sampai 160 cm'],
      ['M', '48 cm', '66 cm', '160 sampai 165 cm'],
      ['L', '50 cm', '68 cm', '165 sampai 170 cm'],
      ['XL', '52 cm', '70 cm', '170 sampai 175 cm'],
      ['XXL', '54 cm', '72 cm', '175 sampai 180 cm'],
    ],
  },
  celana: {
    title: 'Panduan ukuran celana',
    how: 'Ukur lingkar pinggang di tempat celana biasa kamu pakai. Untuk ukuran angka, nomornya sama dengan lingkar pinggang dalam inci.',
    head: ['Ukuran', 'Lingkar pinggang', 'Lingkar pinggul', 'Panjang celana'],
    rows: [
      ['XS / 28', '66 sampai 70 cm', '88 cm', '98 cm'],
      ['S / 30', '71 sampai 76 cm', '92 cm', '100 cm'],
      ['M / 32', '77 sampai 81 cm', '96 cm', '102 cm'],
      ['L / 34', '82 sampai 86 cm', '100 cm', '104 cm'],
      ['XL / 36', '87 sampai 91 cm', '104 cm', '106 cm'],
      ['XXL', '92 sampai 96 cm', '108 cm', '106 cm'],
    ],
  },
  sepatu: {
    title: 'Panduan ukuran sepatu',
    how: 'Ukur panjang telapak kaki dari tumit ke ujung jari terpanjang, sebaiknya sore hari. Tambahkan sekitar 1 cm untuk ruang jari.',
    head: ['Ukuran', 'Panjang kaki', 'Ukuran US', ''],
    rows: [
      ['39', '24,5 cm', '6,5', ''],
      ['40', '25 cm', '7', ''],
      ['41', '26 cm', '8', ''],
      ['42', '26,5 cm', '8,5', ''],
      ['43', '27,5 cm', '9,5', ''],
      ['44', '28 cm', '10', ''],
    ],
  },
};

export type Review = { stars: number; date: string; title: string; text: string; who: string; size?: string; height?: number; photos: string[] };

/** Ulasan contoh di halaman detail. Foto ulasan hanya dipakai di Kaos Lari DryFit. */
export function reviewsFor(slug: string, sizes: string[]): Review[] {
  const apparel = sizes.length > 1;
  const [a, b] = [sizes[Math.min(1, sizes.length - 1)], sizes[Math.min(2, sizes.length - 1)]];
  const shoes = sizes[0] === '39';
  const h = (cm: number) => (shoes ? undefined : cm);
  if (!apparel)
    return [
      { stars: 5, date: '15 Nov 2026', title: 'Kuat dan rapi', text: 'Jahitannya rapi dan bahannya tebal. Dipakai tiap hari ke gym masih seperti baru.', who: 'Bimo, Semarang', photos: [] },
      { stars: 5, date: '6 Nov 2026', title: 'Sesuai foto', text: 'Warnanya sama dengan di foto. Admin cepat balas waktu saya tanya ukuran ruangnya.', who: 'Dinda, Jakarta', photos: [] },
      { stars: 4, date: '29 Okt 2026', title: 'Bagus, pengiriman agak lama', text: 'Barangnya bagus. Pengiriman ke kota saya makan waktu empat hari, tapi resinya dikirim jelas.', who: 'Rara, Makassar', photos: [] },
    ];
  return [
    {
      stars: 5,
      date: '18 Nov 2026',
      title: 'Nyaman dipakai seharian',
      text: 'Bahannya adem dan tidak lengket walau cuaca panas. Sudah beli warna kedua.',
      who: 'Sari, Bandung',
      size: a,
      height: h(160),
      photos: slug === 'kaos-lari-dryfit' ? ['/images/ulasan/ulasan-1.webp', '/images/ulasan/ulasan-2.webp'] : [],
    },
    { stars: 5, date: '9 Nov 2026', title: 'Ukurannya pas', text: 'Ikut panduan ukuran dan hasilnya pas. Warnanya sesuai foto, enak dipakai seharian.', who: 'Dinda, Jakarta', size: b, height: h(163), photos: [] },
    shoes
      ? { stars: 4, date: '2 Nov 2026', title: 'Bagus, agak sempit untuk saya', text: 'Jahitan dan solnya rapi. Kaki saya lebar, jadi lain kali saya ambil satu nomor di atas.', who: 'Rara, Semarang', size: a, photos: [] }
      : { stars: 4, date: '2 Nov 2026', title: 'Bagus, agak pendek untuk saya', text: 'Bahan dan jahitan rapi. Karena badan saya panjang, lain kali saya ambil satu ukuran di atas.', who: 'Rara, Semarang', size: a, height: 170, photos: [] },
  ];
}
