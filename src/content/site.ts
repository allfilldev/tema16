export const site = {
  name: 'Gerak',
  tagline: 'Pakaian harian buatan Bandung',
  description:
    'Gerak membuat pakaian harian buatan Bandung: kaos, kemeja, outer, celana, sepatu, dan aksesoris, plus lini olahraga. Pesan lewat WhatsApp, dikirim ke seluruh Indonesia.',
  url: 'https://tema16.allfilldev.com',
  city: 'Bandung',
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    maps: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    hours: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
    instagram: 'https://www.instagram.com/allfilldev',
    instagramHandle: '@allfilldev',
  },
  announcement: 'Pakai kode GERAK10, diskon 10% pesanan pertama · Gratis ongkir di atas Rp300.000',
  announcementShort: 'Kode GERAK10, diskon 10% pesanan pertama',
  /** Batas belanja untuk gratis ongkir reguler. */
  freeShipping: 300000,
  promo: { code: 'GERAK10', percent: 10 },
};

export type NavId = 'wanita' | 'pria' | 'sepatu' | 'aksesoris' | 'olahraga' | 'sale';

export const nav: { id: NavId; label: string; href: string }[] = [
  { id: 'wanita', label: 'Wanita', href: '/koleksi/wanita' },
  { id: 'pria', label: 'Pria', href: '/koleksi/pria' },
  { id: 'sepatu', label: 'Sepatu', href: '/koleksi/sepatu' },
  { id: 'aksesoris', label: 'Aksesoris', href: '/koleksi/aksesoris' },
  { id: 'olahraga', label: 'Olahraga', href: '/koleksi/olahraga' },
  { id: 'sale', label: 'Sale', href: '/koleksi/sale' },
];

export const usps = ['Bahan adem', 'Jahitan rapi', 'Tukar ukuran 14 hari', 'Kirim se-Indonesia'];

export const faqs = [
  { q: 'Bagaimana cara memilih ukuran?', a: 'Cek panduan ukuran di setiap produk, ada tabel untuk atasan, celana, dan sepatu. Kalau masih ragu, kirim tinggi dan berat badanmu ke admin.' },
  { q: 'Apakah bisa tukar ukuran?', a: 'Bisa, gratis dalam 14 hari selama label masih terpasang dan produk belum dicuci.' },
  { q: 'Berapa lama pengiriman?', a: 'Pesanan dikemas 1 sampai 2 hari kerja. Lama pengiriman tergantung kota tujuan.' },
  { q: 'Metode pembayaran apa saja?', a: 'Transfer bank, QRIS, GoPay, OVO, dan ShopeePay.' },
  { q: 'Apakah ada toko offline?', a: 'Belum. Semua pesanan dilayani online dan dikirim dari Bandung.' },
];

export const orderSteps = [
  'Pilih produk dan ukuran, masukkan ke keranjang.',
  'Checkout, pesananmu terkirim ke WhatsApp admin.',
  'Bayar lewat transfer, QRIS, atau e-wallet.',
  'Paket dikirim 1 sampai 2 hari kerja, resi lewat WhatsApp.',
];

export const story = {
  title: 'Brand lokal dari Bandung. Dipakai setiap hari.',
  text: 'Gerak mulai dari sekelompok teman di Bandung yang mencari kaos dan kemeja yang tetap rapi setelah dicuci berkali-kali. Sekarang kami membuat pakaian harian yang kami pakai sendiri: ke kantor, ke pasar, sampai olahraga di akhir pekan.',
  stats: [
    { big: '2019', text: 'Mulai dari Bandung' },
    { big: '2 bulan', text: 'Setiap desain kami pakai sendiri sebelum dijual' },
    { big: '14 hari', text: 'Tukar ukuran gratis kalau kurang pas' },
  ],
};

export const fabricPoints = [
  { title: '01 · Kain DryFit 160 gsm', text: 'Keringat cepat menguap, tidak menerawang.' },
  { title: '02 · Jahitan flatlock', text: 'Rata di kulit, tidak lecet saat lari jauh.' },
  { title: '03 · Jala di punggung', text: 'Udara masuk di bagian yang paling panas.' },
  { title: '04 · Potongan raglan', text: 'Bahu bebas bergerak saat angkat tangan.' },
];

export const styles = [
  { id: 'kerja', label: 'Kerja', image: '/images/gaya/kerja.webp', alt: 'Pria memakai kemeja putih di kantor sambil memegang cangkir kopi' },
  { id: 'akhir-pekan', label: 'Akhir pekan', image: '/images/gaya/akhir-pekan.webp', alt: 'Wanita memakai jaket denim dan jeans di pasar akhir pekan' },
  { id: 'olahraga', label: 'Olahraga', image: '/images/gaya/olahraga.webp', alt: 'Wanita jogging di taman memakai jaket windbreaker oranye' },
  { id: 'santai', label: 'Santai', image: '/images/gaya/santai.webp', alt: 'Pria memakai hoodie abu duduk santai di kafe' },
] as const;

export const ugc = {
  big: { image: '/images/ugc/ugc-1.webp', alt: 'Sekelompok teman memakai Gerak, duduk di tangga bangunan tua', handle: '@temanbdg, nongkrong sore di Braga' },
  small: [
    { image: '/images/ugc/ugc-2.webp', alt: 'Pelanggan pria memakai jaket coach dan kaos putih di trotoar', handle: '@raka.harian' },
    { image: '/images/ugc/ugc-3.webp', alt: 'Pelanggan wanita memakai hoodie abu di kafe', handle: '@dinda.ngopi' },
  ],
  quotes: [
    { text: 'Kaosnya tebal tapi adem, tidak menerawang. Sudah dicuci berkali-kali kerahnya tetap rapi.', by: 'Sari, Bandung · Kaos Katun Premium' },
    { text: 'Pesan lewat WhatsApp, dibantu pilih ukuran, besoknya sudah dikirim.', by: 'Bimo, Semarang · Kemeja Linen' },
  ],
};

export const shipping = [
  { id: 'reguler', label: 'Reguler', note: 'JNE atau J&T, 2 sampai 4 hari kerja', price: 0 },
  { id: 'express', label: 'Express', note: '1 sampai 2 hari kerja', price: 25000 },
  { id: 'sameday', label: 'Same day', note: 'Khusus Kota Bandung, pesan sebelum 14.00', price: 30000 },
];

export const payments = [
  { id: 'transfer', label: 'Transfer bank', note: 'BCA, Mandiri, atau BRI' },
  { id: 'qris', label: 'QRIS', note: 'Bisa dibayar dari semua aplikasi bank dan e-wallet' },
  { id: 'ewallet', label: 'E-wallet', note: 'GoPay, OVO, atau ShopeePay' },
];

export const provinces = [
  'Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi', 'Sumatera Selatan', 'Kepulauan Bangka Belitung', 'Bengkulu', 'Lampung',
  'DKI Jakarta', 'Banten', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur', 'Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur',
  'Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara',
  'Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat', 'Sulawesi Selatan', 'Sulawesi Tenggara',
  'Maluku', 'Maluku Utara', 'Papua', 'Papua Barat', 'Papua Barat Daya', 'Papua Tengah', 'Papua Pegunungan', 'Papua Selatan',
];
