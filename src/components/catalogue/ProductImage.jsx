import { useLanguage } from "../../locales/useLanguage";
import { FALLBACK_IMG, handleImageError } from "../../data/products";
import { getProductImageSrcSet } from "../../utils/productImageSources";

export default function ProductImage({ product, priority = false }) {
  const { t, productText } = useLanguage();
  const name = productText(product, "name");
  const fallbackAlt = t("productImage.comingSoon", { product: name });
  const source = product.image || FALLBACK_IMG;
  const hasResponsiveImage = import.meta.env.PROD && source.startsWith("/") && source.endsWith(".webp");
  return (
    <img
      key={source}
      className="zw-product-image"
      src={source}
      srcSet={hasResponsiveImage ? getProductImageSrcSet(source) : undefined}
      sizes={hasResponsiveImage ? (
        priority
          ? "(max-width: 899px) min(610px, calc(100vw - 42px)), (max-width: 1247px) 48vw, 600px"
          : "(max-width: 639px) 45vw, (max-width: 1023px) 30vw, 300px"
      ) : undefined}
      alt={source === FALLBACK_IMG ? fallbackAlt : productText(product, "imageAlt") || name}
      width="800"
      height="800"
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={(event) => {
        if (event.currentTarget.hasAttribute("srcset")) {
          event.currentTarget.removeAttribute("srcset");
          return;
        }
        event.currentTarget.alt = fallbackAlt;
        handleImageError(event);
      }}
    />
  );
}
