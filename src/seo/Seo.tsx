import { Helmet } from 'react-helmet-async';
import { absoluteUrl, routeMeta, SITE_NAME, type RouteKey } from './routeMeta';

interface SeoProps {
  route: RouteKey;
}

export function Seo({ route }: SeoProps) {
  const meta = routeMeta[route];
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(meta.image);

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={meta.imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={meta.imageAlt} />
    </Helmet>
  );
}
