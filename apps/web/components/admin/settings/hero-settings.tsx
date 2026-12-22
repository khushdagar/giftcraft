'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowDown, ArrowLeft, ArrowUp, Plus, Trash2, Upload } from 'lucide-react';
import { compressAndUpload } from '@/hooks/use-compressed-upload';
import { Button } from '@/components/ui/button';
import type { HeroSlide } from '@/lib/home-hero';

const todayIST = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

function status(s: HeroSlide): { label: string; className: string } {
  const today = todayIST();
  if (!s.isActive) return { label: 'Off', className: 'bg-gray-100 text-gray-600' };
  if (s.startDate && today < s.startDate) return { label: 'Scheduled', className: 'bg-sky-100 text-sky-700' };
  if (s.endDate && today > s.endDate) return { label: 'Ended', className: 'bg-gray-100 text-gray-600' };
  return { label: 'Live now', className: 'bg-emerald-100 text-emerald-700' };
}

function blankSlide(): HeroSlide {
  return {
    id: `s-${Date.now().toString(36)}`,
    isActive: true,
    eyebrow: '',
    title: '',
    description: '',
    image: '',
    mobileImage: '',
    alt: '',
    primaryCta: { label: 'Explore Gift Collections', href: '/curated-packs' },
    secondaryCta: { label: 'Build Your Own Gift Pack', href: '/box' },
    startDate: '',
    endDate: '',
  };
}

const input =
  'w-full rounded-lg border border-bdr px-3 py-2 text-sm text-ink focus:border-em focus:outline-none';
const labelCls = 'mb-1 block text-xs font-medium text-ink-2';

export function HeroSettings({ initial, isDefault }: { initial: HeroSlide[]; isDefault: boolean }) {
  const router = useRouter();
  const [slides, setSlides] = useState<HeroSlide[]>(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);

  const patch = (id: string, next: Partial<HeroSlide>) =>
    setSlides((prev) => prev.map((s) => (s.id === id ? { ...s, ...next } : s)));

  const move = (index: number, dir: -1 | 1) =>
    setSlides((prev) => {
      const j = index + dir;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[j]] = [next[j]!, next[index]!];
      return next;
    });

  const upload = async (id: string, field: 'image' | 'mobileImage', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('Please select an image file');
    if (file.size > 8 * 1024 * 1024) return toast.error('Image must be under 8MB');
    setUploading(`${id}:${field}`);
    try {
      const data = await compressAndUpload(file, { folder: 'home-banners' });
      patch(id, { [field]: data.url } as Partial<HeroSlide>);
      toast.success('Uploaded. Press Save to publish');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Upload failed');
    } finally {
      setUploading(null);
    }
  };

  const save = async () => {
    const missing = slides.find((s) => !s.title.trim() || !s.image.trim());
    if (missing) return toast.error('Every slide needs a title and a desktop image');
    setSaving(true);
    try {
      const res = await fetch('/api/admin/home-hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slides }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || 'Failed to save');
      toast.success('Saved. The homepage updates within a few minutes');
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <Link href="/admin/settings" className="mb-2 inline-flex items-center gap-1 text-sm text-ink-2 hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Settings
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Homepage hero</h1>
          <p className="mt-1 text-sm text-ink-2">
            Slides with dates appear only between those dates (India time) and show before
            evergreen slides. Leave both dates empty for a slide that always shows.
          </p>
          {isDefault && (
            <p className="mt-2 text-xs text-amber-700">
              Showing the built-in default slides. Nothing has been saved yet.
            </p>
          )}
        </div>
        <Button variant="em" onClick={save} disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </Button>
      </div>

      <div className="space-y-5">
        {slides.map((s, i) => {
          const st = status(s);
          return (
            <div key={s.id} className="rounded-xl border border-bdr bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-ink">Slide {i + 1}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${st.className}`}>{st.label}</span>
                </div>
                <div className="flex items-center gap-1">
                  <label className="mr-2 flex items-center gap-1.5 text-xs text-ink-2">
                    <input
                      type="checkbox"
                      checked={s.isActive}
                      onChange={(e) => patch(s.id, { isActive: e.target.checked })}
                    />
                    Enabled
                  </label>
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="rounded p-1.5 text-ink-2 hover:bg-gray-100 disabled:opacity-30" aria-label="Move up">
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === slides.length - 1} className="rounded p-1.5 text-ink-2 hover:bg-gray-100 disabled:opacity-30" aria-label="Move down">
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlides((prev) => prev.filter((x) => x.id !== s.id))}
                    className="rounded p-1.5 text-ink-2 hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Delete slide"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-[1fr_1.3fr]">
                {/* Images */}
                <div className="space-y-3">
                  {(['image', 'mobileImage'] as const).map((field) => (
                    <div key={field}>
                      <p className={labelCls}>
                        {field === 'image' ? 'Desktop image (wide, required)' : 'Mobile image (portrait, optional)'}
                      </p>
                      <label className="relative flex aspect-video w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-bdr bg-gray-50 hover:bg-gray-100">
                        {s[field] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={s[field]} alt="" className="absolute inset-0 h-full w-full object-cover" />
                        ) : (
                          <span className="flex flex-col items-center text-xs text-ink-3">
                            <Upload className="mb-1 h-5 w-5" />
                            {uploading === `${s.id}:${field}` ? 'Uploading…' : 'Upload'}
                          </span>
                        )}
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(s.id, field, e)} />
                      </label>
                      {s[field] && (
                        <button type="button" onClick={() => patch(s.id, { [field]: '' } as Partial<HeroSlide>)} className="mt-1 text-xs text-ink-3 hover:text-rose-600">
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <div>
                    <label className={labelCls}>Image description (alt text, for SEO)</label>
                    <input className={input} value={s.alt} onChange={(e) => patch(s.id, { alt: e.target.value })} />
                  </div>
                </div>

                {/* Copy, CTAs, dates */}
                <div className="space-y-3">
                  <div>
                    <label className={labelCls}>Small line above the title</label>
                    <input className={input} value={s.eyebrow} onChange={(e) => patch(s.id, { eyebrow: e.target.value })} placeholder="e.g. New Year Gifting 2027" />
                  </div>
                  <div>
                    <label className={labelCls}>Title (press Enter for a line break)</label>
                    <textarea rows={2} className={input} value={s.title} onChange={(e) => patch(s.id, { title: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Description</label>
                    <textarea rows={2} className={input} value={s.description} onChange={(e) => patch(s.id, { description: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {(['primaryCta', 'secondaryCta'] as const).map((key) => (
                      <div key={key} className="space-y-1.5">
                        <p className={labelCls}>{key === 'primaryCta' ? 'Main button' : 'Second button (optional)'}</p>
                        <input
                          className={input}
                          placeholder="Label"
                          value={s[key].label}
                          onChange={(e) => patch(s.id, { [key]: { ...s[key], label: e.target.value } } as Partial<HeroSlide>)}
                        />
                        <input
                          className={input}
                          placeholder="/curated-packs"
                          value={s[key].href}
                          onChange={(e) => patch(s.id, { [key]: { ...s[key], href: e.target.value } } as Partial<HeroSlide>)}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={labelCls}>Show from</label>
                      <input type="date" className={input} value={s.startDate} onChange={(e) => patch(s.id, { startDate: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Show until</label>
                      <input type="date" className={input} value={s.endDate} onChange={(e) => patch(s.id, { endDate: e.target.value })} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {slides.length < 10 && (
        <button
          type="button"
          onClick={() => setSlides((prev) => [...prev, blankSlide()])}
          className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-bdr bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-gray-50"
        >
          <Plus className="h-4 w-4" /> Add slide
        </button>
      )}
    </div>
  );
}
