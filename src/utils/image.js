/*
 * Helpers for Unsplash photos. The image CDN resizes on the fly,
 * so we can ask for a smaller file on small screens.
 */

export const unsplash = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const SRCSET_WIDTHS = [480, 800, 1200, 1600]

/** Build a srcSet from any Unsplash URL by swapping its width parameter. */
export function unsplashSrcSet(url, widths = SRCSET_WIDTHS) {
  if (!url?.includes('images.unsplash.com')) return undefined
  return widths.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ')
}
