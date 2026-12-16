import sharp from 'sharp';

/**
 * Memory guard for the public share-image routes (/og/share.jpg, /og/pack.jpg,
 * /blog/[slug]/og.jpg).
 *
 * Every product, pack and blog page points its og:image at one of them, so a
 * crawler sweeping the site asks for thousands of distinct renders. Each one
 * downloads up to 4 source images and decodes them with sharp; unthrottled,
 * those pile up in memory faster than they finish on the single shared vCPU
 * and the container is OOM-killed ("Containers repeatedly crashing").
 *
 * So: one render at a time, a short waiting line, and everyone beyond it gets
 * the route's fallback card instead of a place in memory.
 */

// libvips keeps its own operation cache (50 MB by default) — useless here, as
// no two requests share a source — and one thread is all the box has.
sharp.cache(false);
sharp.concurrency(1);

/**
 * Decoded-size ceiling. sharp's default allows 268 megapixels, i.e. ~1 GB of
 * raw pixels from a single (small on disk) image. 24 MP is ~96 MB worst case
 * and far above anything the CDN stores.
 */
const MAX_INPUT_PIXELS = 24_000_000;

export function ogSharp(input: Buffer) {
  return sharp(input, { limitInputPixels: MAX_INPUT_PIXELS });
}

const MAX_WAITING = 6;
let busy = false;
const waiting: (() => void)[] = [];

/**
 * Runs `render` when the single slot is free. Resolves to null — without
 * running it — when too many renders are already waiting; the caller should
 * answer with its fallback. The source download belongs INSIDE `render`, so
 * queued requests hold no image buffers while they wait.
 */
export async function withOgSlot<T>(render: () => Promise<T>): Promise<T | null> {
  if (busy) {
    if (waiting.length >= MAX_WAITING) return null;
    await new Promise<void>((resolve) => waiting.push(resolve));
  }
  busy = true;
  try {
    return await render();
  } finally {
    const next = waiting.shift();
    if (next) next();
    else busy = false;
  }
}
