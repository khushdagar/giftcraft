'use client';

import { useEffect, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Check, Copy, Download, ExternalLink, Film, Loader2, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { MediaLibraryEntry } from '@/app/api/admin/products/media-library/route';

type MediaType = 'all' | 'image' | 'video';

interface MediaPage {
  media: MediaLibraryEntry[];
  total: number;
  hasMore: boolean;
  counts: Record<MediaType, number>;
}

const PAGE_SIZE = 60;

const TABS: { value: MediaType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'image', label: 'Photos' },
  { value: 'video', label: 'Videos' },
];

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(ms: number): string {
  return new Date(ms).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}

export function MediaLibrary() {
  const [type, setType] = useState<MediaType>('all');
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<MediaLibraryEntry | null>(null);
  const [copied, setCopied] = useState(false);

  // Debounce the search box.
  useEffect(() => {
    const t = setTimeout(() => setSearch(input.trim()), 300);
    return () => clearTimeout(t);
  }, [input]);

  const query = useInfiniteQuery({
    queryKey: ['admin-media', type, search],
    initialPageParam: 0,
    queryFn: async ({ pageParam }): Promise<MediaPage> => {
      const params = new URLSearchParams({
        type,
        search,
        limit: String(PAGE_SIZE),
        offset: String(pageParam),
      });
      const res = await fetch(`/api/admin/products/media-library?${params}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to load media');
      return json as MediaPage;
    },
    getNextPageParam: (last, pages) =>
      last.hasMore ? pages.reduce((n, p) => n + p.media.length, 0) : undefined,
  });

  const items = query.data?.pages.flatMap((p) => p.media) ?? [];
  const first = query.data?.pages[0];
  const counts = first?.counts;

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-md border border-gray-300 bg-white p-0.5">
          {TABS.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setType(t.value)}
              className={`rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                type === t.value ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {t.label}
              {counts && <span className="ml-1.5 tabular-nums opacity-70">{counts[t.value]}</span>}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search file name, product, alt text…"
            className="w-full rounded-md border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-gray-500 focus:outline-none"
          />
        </div>
      </div>

      {query.isPending ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-lg bg-gray-100" />
          ))}
        </div>
      ) : query.isError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-10 text-center">
          <p className="text-sm text-red-700">{query.error.message}</p>
          <button
            type="button"
            onClick={() => query.refetch()}
            className="mt-3 rounded-md border border-red-300 bg-white px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
          <p className="text-sm text-gray-500">
            {search ? `No media matches “${search}”.` : 'No media uploaded yet.'}
          </p>
        </div>
      ) : (
        <>
          <p className="text-xs text-gray-500">
            Showing {items.length} of {first?.total ?? 0}
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {items.map((m) => (
              <button
                key={m.url}
                type="button"
                onClick={() => setSelected(m)}
                className="group overflow-hidden rounded-lg border border-bdr bg-white text-left hover:border-gray-400"
              >
                <div className="relative aspect-square bg-gray-50">
                  {m.kind === 'video' ? (
                    <>
                      <video
                        src={`${m.url}#t=0.1`}
                        preload="metadata"
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
                        <Film className="h-3 w-3" /> Video
                      </span>
                    </>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.url}
                      alt={m.altText || m.fileName}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>
                <div className="space-y-0.5 p-2">
                  <p className="truncate text-xs font-medium text-ink" title={m.fileName}>
                    {m.fileName}
                  </p>
                  <p className="truncate text-[11px] text-gray-500">
                    {m.productName || m.folder || '—'}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {query.hasNextPage && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => query.fetchNextPage()}
                disabled={query.isFetchingNextPage}
                className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-60"
              >
                {query.isFetchingNextPage && <Loader2 className="h-4 w-4 animate-spin" />}
                Load more
              </button>
            </div>
          )}
        </>
      )}

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="truncate pr-6 text-base">{selected.fileName}</DialogTitle>
              </DialogHeader>
              <div className="flex max-h-[60vh] items-center justify-center overflow-hidden rounded-md bg-gray-50">
                {selected.kind === 'video' ? (
                  <video src={selected.url} controls className="max-h-[60vh] w-full" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selected.url}
                    alt={selected.altText || selected.fileName}
                    className="max-h-[60vh] w-auto object-contain"
                  />
                )}
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                <dt className="text-gray-500">Type</dt>
                <dd className="capitalize">{selected.kind}</dd>
                <dt className="text-gray-500">Folder</dt>
                <dd>{selected.folder || '—'}</dd>
                {selected.productName && (
                  <>
                    <dt className="text-gray-500">Used by</dt>
                    <dd className="truncate">{selected.productName}</dd>
                  </>
                )}
                {selected.altText && (
                  <>
                    <dt className="text-gray-500">Alt text</dt>
                    <dd className="truncate">{selected.altText}</dd>
                  </>
                )}
                <dt className="text-gray-500">Size</dt>
                <dd className="tabular-nums">{formatSize(selected.size)}</dd>
                <dt className="text-gray-500">Uploaded</dt>
                <dd>{formatDate(selected.lastModified)}</dd>
              </dl>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copyUrl(selected.url)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Copied' : 'Copy URL'}
                </button>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <ExternalLink className="h-4 w-4" /> Open
                </a>
                <a
                  href={selected.url}
                  download={selected.fileName}
                  className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Download className="h-4 w-4" /> Download
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
