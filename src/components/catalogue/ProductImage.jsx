import { FALLBACK_IMG, handleImageError } from "../../data/products";

export default function ProductImage({ product, priority = false }) {
  const source = product.image || FALLBACK_IMG;
  return (
    <img
      key={source}
      className="zw-product-image"
      src={source}
      alt={source === FALLBACK_IMG ? `Image coming soon for ${product.name}` : product.name}
      width="800"
      height="800"
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={(event) => {
        event.currentTarget.alt = `Image coming soon for ${product.name}`;
        handleImageError(event);
      }}
    />
  );
}
