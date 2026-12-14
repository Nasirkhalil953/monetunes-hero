export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? 'https://www.monetunes.com').replace(
  /\/$/,
  '',
);
export const SITE_NAME = 'Monetunes';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const defaultImage = {
  image: '/og-image.png',
  imageAlt: 'Monetunes: find royalties you’re owed across 200+ collection societies',
};

export const routeMeta = {
  home: {
    path: '/',
    title: "Monetunes | Collect Every Royalty You're Owed",
    description:
      'Monetunes scans 200+ collection societies worldwide to find unclaimed black box royalties that belong to you, and helps you collect them while you keep 100% ownership.',
    ...defaultImage,
  },
  pricing: {
    path: '/pricing',
    title: 'Pricing | Monetunes Royalty Collection',
    description:
      'Simple commission pricing for artists, songwriters, labels and publishers. No upfront fees: Monetunes only earns when you get paid.',
    ...defaultImage,
  },
} satisfies Record<string, RouteMeta>;

export type RouteKey = keyof typeof routeMeta;

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;
