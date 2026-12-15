import type { ArtKind } from '../lib/art';

/**
 * Beyond Code — My Favorites.
 *
 * Artwork is rendered as inline SVG placeholders (see src/components/Art.astro).
 * To use a real photo later, drop it in `public/images/` and add an `image`
 * field, then render an <img> instead of <Art /> in the page.
 */

export const favorites: {
  category: string;
  name: string;
  note: string;
  art: ArtKind;
}[] = [
  {
    category: 'City',
    name: 'London',
    note: 'Grey skies, long walks along the river, and the kind of anonymity I enjoy.',
    art: 'london',
  },
  {
    category: 'Food',
    name: 'A warm bowl of soup',
    note: 'Gluten-free, slow-simmered, and the thing I make when the day was long.',
    art: 'soup',
  },
  {
    category: 'Movie',
    name: "It's a Wonderful Life",
    note: 'A reminder that an ordinary life can be an extraordinary one.',
    art: 'film',
  },
  {
    category: 'Music',
    name: 'Frank Sinatra',
    note: 'Late-night listening — the voice that makes a room feel calmer.',
    art: 'music',
  },
  {
    category: 'TV Show',
    name: 'Friends',
    note: 'Comfort television. Rewatched more times than I will admit.',
    art: 'tv',
  },
];
