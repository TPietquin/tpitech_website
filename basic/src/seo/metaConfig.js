const resolveUrl = (value, baseUrl) => {
  if (!value) return "";
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  if (!baseUrl) return value;
  const trimmedBase = baseUrl.endsWith("/")
    ? baseUrl.slice(0, -1)
    : baseUrl;
  const path = value.startsWith("/") ? value : `/${value}`;
  return `${trimmedBase}${path}`;
};

export function createMeta({ brand = {}, business = {}, seo = {} } = {}) {
  const brandName = brand.name || "Basic OnePage";
  const job = brand.job || "Service";
  const city = business.addressLocality || brand.city || "Votre ville";
  const baseUrl =
    seo.baseUrl ||
    business.website ||
    (typeof window !== "undefined" ? window.location.origin : "");
  const title = seo.defaultTitle || `${brandName} - ${job} a ${city}`;
  const description =
    seo.defaultDescription ||
    `${brandName} vous accueille a ${city} pour des prestations de ${job.toLowerCase()}.`;
  const ogImage = resolveUrl(seo.ogImage || "/images/og-default.jpg", baseUrl);

  return {
    title,
    description,
    url: baseUrl,
    ogImage,
    locale: "fr_BE",
    siteName: brandName
  };
}

export function createLocalBusinessJsonLd({ brand = {}, business = {} } = {}) {
  return {
    "@context": "https://schema.org",
    "@type": business.type || "LocalBusiness",
    "@id": business.website || undefined,
    name: brand.name,
    legalName: business.legalName || undefined,
    description: brand.baseline || undefined,
    url: business.website || undefined,
    telephone: business.phone || undefined,
    email: business.email || undefined,
    image: brand.logo?.src ? [brand.logo.src] : undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      postalCode: business.postalCode,
      addressLocality: business.addressLocality || brand.city,
      addressCountry: business.addressCountry || "BE"
    },
    sameAs: business.sameAs && business.sameAs.length ? business.sameAs : undefined
  };
}
