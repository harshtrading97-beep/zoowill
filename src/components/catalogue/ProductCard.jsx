import { ArrowUpRight } from "lucide-react";
import { formatPrice } from "../../data/products";
import { ProductRating } from "../reviews/ProductReviews";
import ProductImage from "./ProductImage";
import ProductSpecifications from "./ProductSpecifications";
import { getCategoryLabel } from "../../data/navigation";
import { getProductPath } from "../../utils/productRoutes";
import "./ProductCard.css";

export default function ProductCard({ product, onView }) {
  return (
    <a
      className="product-card"
      href={getProductPath(product.id)}
      aria-label={`View details for ${product.name}`}
      onClick={(event) => {
        if (!onView || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onView(product);
      }}
    >
      <div className="zw-card-media">
        <ProductImage product={product} />
        {product.discount && <span className="zw-card-discount">{product.discount}</span>}
      </div>

      <div className="zw-card-content">
        <p className="zw-card-category">{getCategoryLabel(product.category)}</p>
        <h3 className="zw-card-title">{product.name}</h3>
        <p className="zw-product-caption">{product.caption}</p>
        <ProductRating productId={product.id} />
        <ProductSpecifications product={product} compact />
      </div>

      <div className="zw-card-footer">
        <div className="zw-card-prices">
          <strong>{formatPrice(product.priceINR, product.priceMax)}</strong>
          {product.mrp && product.mrp > product.priceINR && (
            <span className="zw-card-mrp">{formatPrice(product.mrp)}</span>
          )}
        </div>
        <span className="zw-card-details">
          <span className="zw-card-details-label">Details</span>
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
