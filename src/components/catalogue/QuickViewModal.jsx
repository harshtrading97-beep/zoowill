import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, Layers, MessageCircle, Ruler, Share2, ShoppingBag, X } from "lucide-react";
import { CATALOGUE_META, products } from "../../data/products";
import { getCategoryLabel, getProductPrimarySubcategory, getRelatedProducts, normalizeCategoryId, openProductHash } from "../../data/navigation";
import { useLanguage } from "../../locales/useLanguage";
import { useCurrency } from "../../utils/currencyContext";
import { keepDialogFocus } from "../../utils/dialogFocus";
import { productOffer } from "../../utils/pricing";
import { getProductPath } from "../../utils/productRoutes";
import { acquireScrollLock, releaseScrollLock } from "../../utils/smoothScroll";
import CurrencySelector from "../layout/CurrencySelector";
import LanguageSelector from "../layout/LanguageSelector";
import ZoowillLogo from "../layout/Logo";
import ProductReviews, { ProductRating } from "../reviews/ProductReviews";
import ProductCard from "./ProductCard";
import ProductImage from "./ProductImage";
import ProductSpecifications from "./ProductSpecifications";
import "./ProductModal.css";

function PurchaseLink({ buyUrl, whatsappUrl, children }) {
  const Icon = buyUrl ? ShoppingBag : MessageCircle;

  return (
    <a
      href={buyUrl || whatsappUrl}
      target="_blank"
      rel={buyUrl ? "sponsored noopener noreferrer" : "noopener noreferrer"}
      className="zw-pm-purchase"
    >
      <Icon size={18} aria-hidden="true" />
      <span>{children}</span>
      <ArrowUpRight size={17} className="zw-pm-purchase-arrow" aria-hidden="true" />
    </a>
  );
}

export default function ProductModal({ product, contextCategory, onClose, onGoHome, onGoToCategory, onViewProduct }) {
  const { t, nav, productText, priceText, buyText, discountText } = useLanguage();
  const { currency } = useCurrency();
  const [copied, setCopied] = useState(false);
  const scrollContainerRef = useRef(null);
  const shareTimer = useRef(null);

  useEffect(() => () => clearTimeout(shareTimer.current), []);

  const handleShare = useCallback(async () => {
    const url = new URL(getProductPath(product.id), window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(shareTimer.current);
      shareTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t("quickViewModal.copyPrompt"), url);
    }
  }, [product.id, t]);

  useEffect(() => {
    const origBodyOverflow = document.body.style.overflow;
    const origHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    acquireScrollLock("product-modal");
    return () => {
      releaseScrollLock("product-modal");
      document.body.style.overflow = origBodyOverflow;
      document.documentElement.style.overflow = origHtmlOverflow;
    };
  }, []);

  useEffect(() => {
    const scroller = scrollContainerRef.current;
    if (scroller) {
      scroller.scrollTop = 0;
      scroller.querySelector("#product-title")?.focus({ preventScroll: true });
    }
  }, [product]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  if (!product) return null;

  const categoryId = normalizeCategoryId(contextCategory || product.category);
  const categoryLabel = nav(getCategoryLabel(categoryId));
  const primarySub = getProductPrimarySubcategory(product, categoryId);
  const subcategoryLabel = primarySub ? nav(primarySub.label) : null;
  const relatedProducts = getRelatedProducts(product, products, 4);
  const name = productText(product, "name");
  const offer = productOffer(product, currency);
  const price = priceText(offer);
  const purchaseLabel = buyText(offer);
  const priceLabel = t("quickViewModal.price", { currency });
  const whatsappLabel = t("quickViewModal.askAboutThisProductOn");
  const shareLabel = t(copied ? "quickViewModal.copied" : "quickViewModal.share");
  const waMsg = encodeURIComponent(
    `Hello Zoowill Equestrian,\n\nI would like to enquire about *${product.name}*:\n` +
      `• SKU: ${product.sku}\n` +
      `${product.asin ? `• ASIN: ${product.asin}\n` : ""}` +
      `• Currency: ${currency}\n• Product: ${product.id}\n` +
      "Please confirm availability, current pricing and delivery options for this listing."
  );
  const whatsappUrl = `https://wa.me/${CATALOGUE_META.whatsappNumber}?text=${waMsg}`;

  function showCategory(subId = null) {
    if (onGoToCategory) onGoToCategory(categoryId, subId);
    else onClose();
  }

  return (
    <div
      data-lenis-prevent="true"
      className="zw-pm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-title"
      onKeyDown={keepDialogFocus}
    >
      <header className="zw-pm-header">
        <div className="zw-pm-header-inner">
          <button
            type="button"
            onClick={onClose}
            className="zw-pm-pill-btn zw-pm-back-to-catalogue"
            aria-label={t("quickViewModal.backToCatalogue")}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{t("quickViewModal.backToCatalogue2")}</span>
          </button>

          <button
            type="button"
            onClick={onGoHome || onClose}
            className="zw-pm-logo"
            aria-label={t("quickViewModal.goToHome")}
          >
            <ZoowillLogo height={34} />
          </button>

          <div className="zw-pm-tools">
            <button
              type="button"
              onClick={handleShare}
              title={t("quickViewModal.copyLink")}
              aria-label={shareLabel}
              className={`zw-pm-pill-btn zw-pm-share${copied ? " is-copied" : ""}`}
            >
              {copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />}
              <span>{shareLabel}</span>
            </button>
            <span className="sr-only" role="status">{copied ? shareLabel : ""}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("quickViewModal.closeProductView")}
              className="zw-pm-pill-btn zw-pm-close-circle"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="zw-pm-preferences">
            <CurrencySelector />
            <LanguageSelector />
          </div>
        </div>
      </header>

      <div className="zw-pm-scroll" ref={scrollContainerRef}>
        <main className="zw-pm-main">
          <nav className="zw-pm-breadcrumb" aria-label={t("quickViewModal.breadcrumb")}>
            <button type="button" onClick={onGoHome || onClose}>{t("quickViewModal.home")}</button>
            <ChevronRight size={13} aria-hidden="true" />
            <button type="button" onClick={() => showCategory()}>{categoryLabel}</button>
            {primarySub && (
              <>
                <ChevronRight size={13} aria-hidden="true" />
                <button type="button" onClick={() => showCategory(primarySub.id)}>{subcategoryLabel}</button>
              </>
            )}
            <ChevronRight size={13} className="zw-pm-crumb-tail" aria-hidden="true" />
            <span className="zw-pm-crumb-current" aria-current="page" title={name}>{name}</span>
          </nav>

          <div className="zw-pm-hero">
            <div className="zw-pm-intro">
              <h1 id="product-title" tabIndex={-1}>{name}</h1>
              {product.caption && <p className="zw-detail-caption">{productText(product, "caption")}</p>}
              <ProductRating productId={product.id} />
            </div>

            <figure className="zw-pm-stage">
              <div className="zw-pm-photo"><ProductImage product={product} priority /></div>
              <figcaption className="zw-pm-reference">
                <span>SKU <strong>{product.sku}</strong></span>
                {product.asin && <span>ASIN <strong>{product.asin}</strong></span>}
              </figcaption>
            </figure>

            <div className="zw-pm-price-box">
              <p className="zw-pm-price-label">{priceLabel}</p>
              <div className="zw-pm-price-row" role="status">
                <strong className="zw-pm-price">{price}</strong>
                {offer.mrpLabel && <span className="zw-pm-mrp">{offer.mrpLabel}</span>}
                {offer.discount && <span className="zw-pm-discount">{discountText(offer.discount)}</span>}
              </div>
              <p className="zw-pm-price-note">{t("quickViewModal.cataloguePricesAreIndicativeCheck")}</p>
              <div className="zw-pm-offer-status">
                <span>{t("quickViewModal.retailBulkStableEnquiriesWelcome")}</span>
                <strong>{t("quickViewModal.availabilityOnEnquiry")}</strong>
              </div>
              <div className="zw-pm-purchase-actions">
                <PurchaseLink buyUrl={offer.buyUrl} whatsappUrl={whatsappUrl}>{purchaseLabel}</PurchaseLink>
                {offer.buyUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="zw-pm-purchase zw-pm-purchase--secondary">
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>{whatsappLabel}</span>
                    <ArrowUpRight size={17} className="zw-pm-purchase-arrow" aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="zw-pm-price-note zw-pm-seller-note">{t("quickViewModal.theSellerSetsTheFinal")}</p>
            </div>

            <section className="zw-pm-overview zw-pm-info-card" aria-labelledby="product-overview">
              <h2 id="product-overview" className="zw-product-section-heading">{t("quickViewModal.productOverview")}</h2>
              <p className="zw-product-overview">{productText(product, "description")}</p>
            </section>
          </div>

          <div className="zw-pm-details">
            <section className="zw-pm-info-card zw-pm-specs" aria-labelledby="product-specs">
              <h2 id="product-specs" className="zw-product-section-heading">
                <Layers size={18} aria-hidden="true" />
                {t("quickViewModal.keyFeaturesSpecifications")}
              </h2>
              <ProductSpecifications product={product} />
              <ul className="zw-pm-highlights">
                {product.highlights.map((spec, index) => (
                  <li key={index}>{productText(product, `highlights.${index}`, spec)}</li>
                ))}
                <li>
                  <strong>{t("quickViewModal.manufacturer")}</strong>{" "}
                  {product.manufacturer || CATALOGUE_META.manufacturer},{" "}
                  {product.countryOfOrigin ? productText(product, "countryOfOrigin") : CATALOGUE_META.origin}.
                </li>
                {product.partNumber && (
                  <li><strong>{t("quickViewModal.partReference")}</strong> {product.partNumber}</li>
                )}
              </ul>
            </section>

            <div className="zw-pm-detail-stack">
              {product.fitNote && (
                <section className="zw-pm-fit zw-pm-info-card" aria-labelledby="product-fit">
                  <h2 id="product-fit" className="zw-product-section-heading">
                    <Ruler size={18} aria-hidden="true" />
                    {t("quickViewModal.fitAndMeasurements")}
                  </h2>
                  <p className="zw-product-overview">{productText(product, "fitNote")}</p>
                </section>
              )}
              {product.sizeGuide && (
                <section className="zw-pm-info-card zw-pm-size-guide" aria-labelledby="product-size-guide">
                  <h2 id="product-size-guide" className="zw-product-section-heading">{t("quickViewModal.sizeGuide")}</h2>
                  <p className="zw-product-overview">{productText(product, "sizeGuide.flatMeasurements", product.sizeGuide.flatMeasurements)}</p>
                  <p className="zw-product-overview">{t("quickViewModal.compareYourChestWaistAnd")}</p>
                  <table>
                    <caption>{t("quickViewModal.bodyMeasurementsInCm")}</caption>
                    <thead>
                      <tr>
                        {["size", "chest", "waist", "overShoulder"].map((label) => (
                          <th key={label} scope="col">{t(`quickViewModal.measurement.${label}`)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {product.sizeGuide.rows.map(({ size, chest, waist, overShoulder }) => (
                        <tr key={size}>
                          <th scope="row">{size}</th>
                          {[chest, waist, overShoulder].map((range, index) => <td key={index}>{range}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              )}
              <ProductReviews product={product} />
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <section className="zw-pm-related-wrap" aria-labelledby="product-related">
              <div className="zw-pm-related-heading">
                <div>
                  <p>{t("quickViewModal.relatedFrom", { category: subcategoryLabel || categoryLabel })}</p>
                  <h2 id="product-related" className="zw-product-section-heading">{t("quickViewModal.youMayAlsoLike2")}</h2>
                </div>
                <button type="button" onClick={() => showCategory(primarySub?.id)} className="zw-pm-pill-btn">
                  <span>{t("quickViewModal.viewAll", { category: subcategoryLabel || categoryLabel })}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="zw-pm-related-grid">
                {relatedProducts.map((related) => (
                  <ProductCard key={related.id} product={related} onView={onViewProduct || ((chosen) => openProductHash(chosen.id))} />
                ))}
              </div>
            </section>
          )}
        </main>

        <footer className="zw-pm-footer">
          <div className="zw-pm-footer-inner">
            <p>{t("quickViewModal.zoowillEquestrianHarshInternationalCrafted")}</p>
            <button type="button" onClick={onClose} className="zw-pm-pill-btn">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t("quickViewModal.backToFullCatalogue")}</span>
            </button>
          </div>
        </footer>
      </div>

      <div className="zw-pm-mobile-bar">
        <div className="zw-pm-mobile-price">
          <p className="zw-pm-price-label">{priceLabel}</p>
          <strong>{price}</strong>
        </div>
        <div className="zw-pm-mobile-actions">
          {offer.buyUrl && (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={whatsappLabel} className="zw-pm-pill-btn zw-pm-mobile-whatsapp">
              <MessageCircle size={18} aria-hidden="true" />
            </a>
          )}
          <PurchaseLink buyUrl={offer.buyUrl} whatsappUrl={whatsappUrl}>{purchaseLabel}</PurchaseLink>
        </div>
      </div>
    </div>
  );
}
