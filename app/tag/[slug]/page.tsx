import { notFound } from 'next/navigation';
import { getPostsByTag, getTrendingPosts, getCategories, getSiteSettings } from '@/lib/queries';
import PostCard from '@/components/PostCard';
import Sidebar from '@/components/Sidebar';
import Breadcrumbs from '@/components/Breadcrumbs';

export const revalidate = 60;

export default async function TagPage({ params }: { params: { slug: string } }) {
  const { tag, posts } = await getPostsByTag(params.slug);
  if (!tag) notFound();

  const [trending, categories, settings] = await Promise.all([
    getTrendingPosts(5),
    getCategories(),
    getSiteSettings(),
  ]);

  return (
    <div className="max-w-content mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
        <div>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: `#${tag.name}` }]} />
          <h1 className="font-display font-bold text-3xl">#{tag.name}</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10 mt-8">
            {posts.map((post: any) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          {posts.length === 0 && <p className="text-ink/50 mt-10">No stories tagged yet.</p>}
        </div>
        <Sidebar trending={trending} categories={categories} settings={settings} />
      </div>
    </div>
  );
}
