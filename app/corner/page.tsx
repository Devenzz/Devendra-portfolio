import type { Metadata } from 'next';
import CornerFeed from './CornerFeed';
import { getPosts } from '@/lib/server-content';
import { SITE_URL } from '@/lib/format';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'My Corner',
  description: "My Corner – photos, moments and writing from Devendra Gangurde's life outside work.",
  alternates: { canonical: `${SITE_URL}/corner` },
  openGraph: { url: `${SITE_URL}/corner`, title: 'My Corner | Devendra Gangurde' },
};

export default async function CornerPage() {
  const posts = await getPosts();
  return <CornerFeed posts={posts} />;
}
