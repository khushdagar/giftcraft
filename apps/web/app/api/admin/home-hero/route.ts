import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { HERO_SETTING_KEY, heroSlidesSchema } from '@/lib/home-hero';

export const dynamic = 'force-dynamic';

const bodySchema = z.object({ slides: heroSlidesSchema });

/** Saves the homepage hero slides (/admin/settings/hero). */
export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session || session.user.role !== 'super_admin') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    const parsed = bodySchema.safeParse(await request.json());
    if (!parsed.success) {
      const first = parsed.error.errors[0];
      return NextResponse.json(
        { success: false, error: first ? `${first.path.join('.')}: ${first.message}` : 'Invalid slides' },
        { status: 400 }
      );
    }

    const { slides } = parsed.data;
    for (const s of slides) {
      if (s.startDate && s.endDate && s.startDate > s.endDate) {
        return NextResponse.json(
          { success: false, error: `"${s.title}": end date is before start date` },
          { status: 400 }
        );
      }
    }

    await prisma.platformSetting.upsert({
      where: { key: HERO_SETTING_KEY },
      update: { value: slides },
      create: { key: HERO_SETTING_KEY, value: slides },
    });

    // The homepage is ISR-cached for an hour; refresh it now. (The DO edge
    // cache in front of it can still hold the old HTML for up to an hour.)
    revalidatePath('/');

    return NextResponse.json({ success: true, data: { slides } });
  } catch (error) {
    console.error('PUT /api/admin/home-hero failed:', error);
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}
