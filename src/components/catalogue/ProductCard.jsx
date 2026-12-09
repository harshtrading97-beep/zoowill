import { useLanguage } from "../../locales/useLanguage";
import { ArrowUpRight } from "lucide-react";
import { useCurrency } from "../../utils/currencyContext";
import { productOffer } from "../../utils/pricing";
import { ProductRating } from "../reviews/ProductReviews";
import ProductImage from "./ProductImage";
import ProductSpecifications from "./ProductSpecifications";
import { getCategoryLabel } from "../../data/navigation";
import { getProductPath } from "../../utils/productRoutes";
import "./ProductCard.css";

export default function ProductCard({ product, onView }) {
  const { t, nav, productText, priceText, discountText } = useLanguage();
  const { currency } = useCurrency();
  const name = productText(product, "name");
  const offer = productOffer(product, currency);
  return (
    <a
      className="product-card"
      href={getProductPath(product.id)}
      aria-label={t("productCard.viewDetails", { product: name })}
      onClick={(event) => {
        if (!onView || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onView(product);
      }}
    >
      <div className="zw-card-media">
        <ProductImage product={product} />
        {offer.discount && <span className="zw-card-discount">{discountText(offer.discount)}</span>}
      </div>

      <div className="zw-card-content">
        <p className="zw-card-category">{nav(getCategoryLabel(product.category))}</p>
        <h3 className="zw-card-title">{name}</h3>
        <p className="zw-product-caption">{productText(product, "caption")}</p>
        <ProductRating productId={product.id} />
        <ProductSpecifications product={product} compact />
      </div>

      <div className="zw-card-footer">
        <div className="zw-card-prices">
          <strong>{priceText(offer)}</strong>
          {offer.mrpLabel && (
            <span className="zw-card-mrp">{offer.mrpLabel}</span>
          )}
        </div>
        <span className="zw-card-details">
          <span className="zw-card-details-label">{t("productCard.details")}</span>
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
