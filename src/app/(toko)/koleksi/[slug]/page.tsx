import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { collectionHref, collections, getCollection } from '@/content/catalog';
import { CollectionPage } from '@/sections/CollectionPage';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.filter((c) => c.slug !== 'semua').map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCollection((await params).slug);
  return c ? { title: c.title, description: c.intro, alternates: { canonical: collectionHref(c.slug) } } : {};
}

export default async function KoleksiDetailPage({ params }: Props) {
  const c = getCollection((await params).slug);
  if (!c || c.slug === 'semua') notFound();
  return <CollectionPage collection={c} />;
}
