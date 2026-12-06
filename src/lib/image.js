/**
 * Requests a smaller copy of Unsplash images (e.g. for cart thumbnails)
 * so phones download less. Other image links are returned unchanged.
 */
export function sized(src, width) {
  if (!src || !src.includes('images.unsplash.com')) return src;
  try {
    const url = new URL(src);
    url.searchParams.set('w', String(width));
    return url.toString();
  } catch {
    return src;
  }
}
