import { useEffect, useRef } from "react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useLanguage } from "../../locales/useLanguage";
import { keepDialogFocus } from "../../utils/dialogFocus";
import ZoowillLogo from "../layout/Logo";
import ProductImage from "./ProductImage";
import "./ProductModal.css";

export default function ProductLoading({ product, onClose }) {
  const { t, productText } = useLanguage();
  const heading = useRef(null);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      className="zw-pm-overlay zw-pm-loading"
      data-lenis-prevent="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="loading-product-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
        else keepDialogFocus(event);
      }}
    >
      <header className="zw-pm-header">
        <div className="zw-pm-header-inner">
          <button type="button" className="zw-pm-pill-btn zw-pm-back-to-catalogue" onClick={onClose} aria-label={t("quickViewModal.backToCatalogue")}>
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{t("quickViewModal.backToCatalogue2")}</span>
          </button>
          <div className="zw-pm-logo"><ZoowillLogo height={34} /></div>
        </div>
      </header>
      <div className="zw-pm-scroll">
        <main className="zw-pm-main">
          <div className="zw-pm-hero">
            <div className="zw-pm-intro">
              <div className="zw-pm-loading-status" role="status">
                <span className="zw-pm-loading-emblem" aria-hidden="true"><ShoppingBag size={19} strokeWidth={1.55} /></span>
                <span className="zw-pm-loading-message">
                  {t("app.loadingProduct")}
                  <span className="zw-pm-loading-track" aria-hidden="true" />
                </span>
              </div>
              <h1 id="loading-product-title" tabIndex={-1} ref={heading}>{productText(product, "name")}</h1>
              {product.caption && <p className="zw-detail-caption">{productText(product, "caption")}</p>}
            </div>
            <figure className="zw-pm-stage">
              <div className="zw-pm-photo"><ProductImage product={product} priority /></div>
            </figure>
            <div className="zw-pm-price-box zw-pm-skeleton" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
