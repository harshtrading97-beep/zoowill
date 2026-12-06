export const SITE_URL = "https://zoowill.com";
const brand = "ZoOwill Equestrian";

export function getMetadataTags({ title, description, path = "/", product, noindex = false }) {
  const url = new URL(path, SITE_URL).href;
  const hasPhoto = product?.image?.startsWith("/");
  const image = new URL(hasPhoto ? product.image : "/logo.jpeg", SITE_URL).href;
  const imageAlt = hasPhoto ? product.imageAlt || product.name : `${brand} logo`;

  return {
    canonical: url,
    tags: [
      ["name", "description", description],
      ["name", "robots", noindex ? "noindex, follow" : "index, follow"],
      ["property", "og:type", product ? "product" : "website"],
      ["property", "og:site_name", brand],
      ["property", "og:title", title],
      ["property", "og:description", description],
      ["property", "og:url", url],
      ["property", "og:image", image],
      ["property", "og:image:alt", imageAlt],
      ["name", "twitter:card", hasPhoto ? "summary_large_image" : "summary"],
      ["name", "twitter:title", title],
      ["name", "twitter:description", description],
      ["name", "twitter:image", image],
      ["name", "twitter:image:alt", imageAlt],
    ],
    structuredData: noindex ? null : {
      "@context": "https://schema.org",
      ...(product ? {
        "@type": "Product",
        name: product.name,
        description: product.description,
        sku: product.sku,
        brand: { "@type": "Brand", name: "ZoOwill" },
        url,
        ...(hasPhoto ? { image } : {}),
      } : {
        "@type": "WebSite",
        name: brand,
        url,
        publisher: {
          "@type": "Organization",
          name: brand,
          url,
          logo: image,
        },
      }),
    },
  };
}

export function applyPageMetadata(metadata) {
  const { canonical, tags, structuredData } = getMetadataTags(metadata);
  document.title = metadata.title;
  document.querySelector('link[rel="canonical"]').href = canonical;
  for (const [attribute, key, content] of tags) {
    let tag = document.querySelector(`meta[${attribute}="${key}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attribute, key);
      document.head.append(tag);
    }
    tag.content = content;
  }
  let schema = document.getElementById("page-structured-data");
  if (!structuredData) {
    schema?.remove();
    return;
  }
  if (!schema) {
    schema = document.createElement("script");
    schema.id = "page-structured-data";
    schema.type = "application/ld+json";
    document.head.append(schema);
  }
  schema.textContent = JSON.stringify(structuredData);
}
