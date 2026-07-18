import Head from "next/head";
import { SITE } from "@/lib/site";

const Seo = ({
  title = SITE.title,
  description = SITE.description,
  path = "/",
}) => {
  const pageTitle = title === SITE.title ? title : `${title} | ${SITE.name}`;
  const canonical = SITE.url ? `${SITE.url}${path}` : undefined;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content={SITE.name} />
      {canonical ? <link rel="canonical" href={canonical} /> : null}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      {canonical ? <meta property="og:url" content={canonical} /> : null}
      <meta property="og:site_name" content={SITE.name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
    </Head>
  );
};

export default Seo;
