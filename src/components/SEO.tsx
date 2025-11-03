import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  structuredData?: object;
  canonicalPath?: string;
}

const SEO = ({ title, description, keywords = [], image, structuredData, canonicalPath }: SEOProps) => {
  const { pathname } = useLocation();
  const url = typeof window !== 'undefined' ? window.location.origin + (canonicalPath || pathname) : (canonicalPath || pathname);
  const metaTitle = `${title} | Velovista`;

  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(", ")} />}
      <link rel="canonical" href={url} />

      {/* OpenGraph */}
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {structuredData && (
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
