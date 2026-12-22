import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { getAllHeroSlides } from '@/lib/home-hero';
import { HeroSettings } from '@/components/admin/settings/hero-settings';

export const dynamic = 'force-dynamic';

export default async function HeroSettingsPage() {
  const session = await auth();
  if (!session || session.user.role !== 'super_admin') {
    redirect('/');
  }

  const { slides, isDefault } = await getAllHeroSlides();
  return <HeroSettings initial={slides} isDefault={isDefault} />;
}
