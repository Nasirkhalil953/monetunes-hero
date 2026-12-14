# Monetunes hero rebuild

A rebuild of the monetunes.com hero section, written from scratch in React and TypeScript.

Live demo: https://monetunes-hero-theta.vercel.app

![Monetunes hero at 1440px](docs/hero.png)

## Stack

- React 18 and TypeScript (strict)
- Vite
- Tailwind CSS with custom theme tokens
- Framer Motion
- React Router and react-helmet-async
- vite-react-ssg for prerendering
- Inter via @fontsource/inter
- ESLint and Prettier

## Running it

```bash
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` runs the typecheck and lint first, then prerenders every route into `dist/`.

## Notes

- Colours, radii and type sizes live as tokens in `tailwind.config.ts`. The brand red is too dark for small text on the black canvas, so small red text uses a lighter tint that passes WCAG AA.
- The hero copy fades in with plain CSS, so the prerendered page animates on first paint without waiting for React. Framer Motion handles the hub diagram and menus, and the pulses and marquee are CSS loops. With reduced motion turned on, the entrance, pulses and marquee all stop.
- Each route gets its own title, description, canonical link, Open Graph and Twitter tags from `src/seo/routeMeta.ts`. At build time vite-react-ssg writes every route to its own HTML file with those tags in the head, so crawlers and link previews see the right meta before any JavaScript runs. The site stays a normal SPA after hydration, so the shared meta tag problem is fixed without rebuilding the site.

## Lighthouse (mobile, live site)

| Page     | Performance | Accessibility | Best Practices | SEO |
| -------- | ----------- | ------------- | -------------- | --- |
| /        | 96          | 100           | 100            | 100 |
| /pricing | 99          | 100           | 100            | 100 |

Performance is the median of five runs; it moves a few points between runs.
