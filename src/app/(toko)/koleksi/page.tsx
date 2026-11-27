import type { Metadata } from 'next';
import { getCollection } from '@/content/catalog';
import { CollectionPage } from '@/sections/CollectionPage';

const collection = getCollection('semua')!;

export const metadata: Metadata = { title: collection.title, description: collection.intro, alternates: { canonical: '/koleksi' } };

export default function KoleksiPage() {
  return <CollectionPage collection={collection} />;
}
