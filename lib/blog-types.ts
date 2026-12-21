// Client-safe blog types and helpers. Keep Node-only code (fs) in lib/blog.ts.

export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  substackUrl: string | null;
  // Featured image under /public (e.g. /images/blog/<slug>.jpg, 1500x1000) and its alt text.
  // A matching <slug>-og.jpg (1200x630) is used for social previews.
  image: string | null;
  imageAlt: string;
}

export interface Post extends PostSummary {
  html: string;
}

export function formatPostDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

// Social preview image: /images/blog/<slug>.jpg -> /images/blog/<slug>-og.jpg (1200x630).
export function ogImageFor(image: string) {
  return image.replace(/\.jpg$/, '-og.jpg');
}
