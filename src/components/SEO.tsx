import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  url?: string;
  image?: string;
}

const siteName = 'LuxeWear Kenya';
const defaultImage = 'https://images.unsplash.com/photo-1495121605193-b116b5b9c5d5?auto=format&fit=crop&w=1200&q=80';

export function SEO({ title, description, url = 'https://luxewear-kenya.example.com', image = defaultImage }: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteName,
          url,
          logo: defaultImage,
          contactPoint: [{
            '@type': 'ContactPoint',
            telephone: '+254716194441',
            contactType: 'customer service',
          }],
          sameAs: [],
        })}
      </script>
    </Helmet>
  );
}
