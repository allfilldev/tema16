export type Gender = 'wanita' | 'pria' | 'unisex';
export type CategoryId = 'kaos' | 'kemeja' | 'outer' | 'celana' | 'sepatu' | 'aksesoris' | 'olahraga';
export type StyleId = 'kerja' | 'akhir-pekan' | 'olahraga' | 'santai';
export type SizeChartId = 'atasan' | 'celana' | 'sepatu';

export type ColorOption = {
  name: string;
  hex: string;
  /** Foto packshot warna ini, 1000x1250 di latar #EFEFEF. */
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  gender: Gender;
  category: CategoryId;
  /** Jenis untuk chip dan filter: Kaos, Tank, Sports bra, dan seterusnya. */
  kind: string;
  styles: StyleId[];
  /** Contoh: "Regular fit", "Support sedang", "Muat sepatu dan handuk". */
  fit: string;
  price: number;
  compareAt?: number;
  badge?: 'Baru';
  /** Lini olahraga (label dan koleksi Olahraga). */
  sport?: boolean;
  /** Masuk Koleksi Linen di beranda. */
  linen?: boolean;
  /** Tabel panduan ukuran yang dipakai. Kosong untuk produk satu ukuran. */
  sizeChart?: SizeChartId;
  rating: number;
  reviewCount: number;
  colors: ColorOption[];
  sizes: string[];
  soldOut?: string[];
  /** Foto tambahan di galeri detail (model, detail kain). Dipakai untuk warna pertama. */
  gallery?: string[];
  description: string;
  material: string;
  /** Catatan di bawah pilihan ukuran. */
  sizeNote?: string;
  popularity: number;
  /** Tanggal masuk katalog (YYYY-MM-DD), untuk urutan "Terbaru". */
  addedAt: string;
};
