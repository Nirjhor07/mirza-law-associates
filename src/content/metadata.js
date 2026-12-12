import { SITE_CONFIG } from "./site";
import { TRANSLATIONS } from "./translations";

/**
 * Generates localized Next.js Metadata for static routes.
 * Emits canonical and hreflang alternates only when productionDomain is configured.
 *
 * @param {"en" | "bn"} locale
 * @param {string} routePath - e.g. "/en/" or "/bn/" or "/"
 */
export function buildPageMetadata(locale, routePath) {
  const t = TRANSLATIONS[locale];
  const domain = SITE_CONFIG.productionDomain?.replace(/\/$/, "");

  const metadata = {
    title: t.metadata.title,
    description: t.metadata.description,
    openGraph: {
      title: t.metadata.ogTitle,
      description: t.metadata.ogDescription,
      locale: locale === "bn" ? "bn_BD" : "en_US",
      type: "website",
    },
  };

  if (domain) {
    metadata.metadataBase = new URL(domain);
    metadata.alternates = {
      canonical: `${domain}${routePath}`,
      languages: {
        en: `${domain}/en/`,
        bn: `${domain}/bn/`,
      },
    };
    metadata.openGraph.url = `${domain}${routePath}`;
  }

  return metadata;
}
