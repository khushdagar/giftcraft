import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { MediaLibrary } from '@/components/admin/media/media-library';

// Session-scoped admin page — must never be served from the render cache.
export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  const session = await auth();
  if (!session || session.user.role !== 'super_admin') {
    redirect('/');
  }

  return (
    <>
      <div className="mb-8 border-b border-bdr pb-8">
        <h1 className="text-3xl font-normal tracking-tight text-ink">Media</h1>
        <p className="mt-1 text-sm text-ink-2">
          Every photo and video uploaded to the platform — products, blog, categories, occasions
          and more.
        </p>
      </div>
      <MediaLibrary />
    </>
  );
}
