import { useLanguage } from "../../locales/useLanguage";
import { useState, useEffect, useCallback, useRef } from "react";
import {
  X,
  ArrowLeft,
  ArrowUpRight,
  ShoppingBag,
  MessageCircle,
  ChevronRight,
  Layers,
  Share2,
  Check,
} from "lucide-react";
import CurrencySelector from "../layout/CurrencySelector";
import LanguageSelector from "../layout/LanguageSelector";
import { useCurrency } from "../../utils/currencyContext";
import { productOffer } from "../../utils/pricing";
import { CATALOGUE_META, products } from "../../data/products";
import {
  getCategoryLabel,
  getProductPrimarySubcategory,
  getRelatedProducts,
  normalizeCategoryId,
  openProductHash,
} from "../../data/navigation";
import ProductReviews, { ProductRating } from "../reviews/ProductReviews";
import { acquireScrollLock, releaseScrollLock } from "../../utils/smoothScroll";
import { keepDialogFocus } from "../../utils/dialogFocus";
import { getProductPath } from "../../utils/productRoutes";
import ProductCard from "./ProductCard";
import ProductImage from "./ProductImage";
import ProductSpecifications from "./ProductSpecifications";

export default function ProductModal({ product, contextCategory, onClose, onGoHome, onGoToCategory, onViewProduct }) {
  const { t, nav, productText, priceText, buyText, discountText } = useLanguage();
  const { currency } = useCurrency();
  const [copied, setCopied]               = useState(false);
  const scrollContainerRef                = useRef(null);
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
    if (product && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
      scrollContainerRef.current.querySelector("#product-title")?.focus({ preventScroll: true });
    }
  }, [product]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!product) return null;

  const categoryId = normalizeCategoryId(contextCategory || product.category);
  const categoryLabel = nav(getCategoryLabel(categoryId));
  const name = productText(product, "name");
  const primarySub = getProductPrimarySubcategory(product, categoryId);
  const relatedProducts = getRelatedProducts(product, products, 4);

  const offer = productOffer(product, currency);
  const waMsg = encodeURIComponent(
    `Hello Zoowill Equestrian,\n\nI would like to enquire about *${product.name}*:\n` +
      `• SKU: ${product.sku}\n` +
      `${product.asin ? `• ASIN: ${product.asin}\n` : ""}` +
      `• Currency: ${currency}\n• Product: ${product.id}\n` +
      `Please confirm availability, current pricing and delivery options for this listing.`
  );

  const whatsappUrl = `https://wa.me/${CATALOGUE_META.whatsappNumber}?text=${waMsg}`;

  return (
    <>
      <style>{`
        @keyframes zwModalFadeUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .zw-pm-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: #FAF8F5;
          overflow-y: auto;
          overflow-x: clip;
          -webkit-overflow-scrolling: touch;
          animation: zwModalFadeUp 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          padding-bottom: calc(84px + env(safe-area-inset-bottom, 0px));
        }
        @media (min-width: 768px) {
          .zw-pm-overlay {
            padding-bottom: 0;
          }
        }

        .zw-pm-header {
          position: sticky;
          top: 0;
          z-index: 40;
          padding-top: env(safe-area-inset-top, 0px);
          background: rgba(250, 248, 245, 0.92);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(231, 174, 175, 0.42);
        }
        .zw-pm-header-inner {
          max-width: 1320px;
          margin: 0 auto;
          min-height: 62px;
          padding: 8px 14px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          justify-content: space-between;
          gap: 4px 12px;
        }
        @media (min-width: 768px) {
          .zw-pm-header-inner {
            min-height: 70px;
            padding-inline: 28px;
          }
        }

        .zw-pm-brand-row { display: contents; }
        .zw-pm-breadcrumb {
          display: flex;
          grid-area: 2 / 1 / 3 / -1;
          flex-wrap: wrap;
          align-items: center;
          gap: 5px;
          min-width: 0;
          font: 11px var(--font-ui);
          color: #645a53;
        }
        .zw-pm-crumb-current,
        .zw-pm-crumb-tail { display: none; }
        @media (min-width: 860px) {
          .zw-pm-brand-row { display: flex; align-items: center; gap: 14px; min-width: 0; }
          .zw-pm-breadcrumb {
            flex-wrap: nowrap;
            gap: 8px;
          }
          .zw-pm-crumb-current,
          .zw-pm-crumb-tail { display: block; }
        }

        .zw-pm-crumb-btn {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          font-family: inherit;
          font-size: 11px;
          font-weight: 500;
          color: #6B625C;
          white-space: nowrap;
          transition: color 0.2s ease;
        }
        .zw-pm-crumb-btn:hover {
          color: #D44515;
        }

        .zw-pm-pill-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          height: 38px;
          padding: 0 14px;
          border-radius: 100px;
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.6);
          color: #1A1715;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(26, 23, 21, 0.04);
          transition: all 0.25s ease;
        }
        .zw-pm-pill-btn:hover {
          border-color: #D44515;
          color: #D44515;
          transform: translateY(-1px);
        }
        .zw-pm-pill-btn.is-copied {
          background: #1A1715;
          border-color: #1A1715;
          color: #FAF8F5;
        }

        .zw-pm-close-circle {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #1A1715;
          border: 1px solid #1A1715;
          color: #FAF8F5;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.25s ease;
        }
        .zw-pm-close-circle:hover {
          background: #D44515;
          border-color: #D44515;
          transform: rotate(90deg);
        }

        .zw-pm-main {
          max-width: 1320px;
          margin: 0 auto;
          padding: 20px 14px 48px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
          align-items: start;
        }
        @media (min-width: 768px) {
          .zw-pm-main {
            padding: 34px 28px 64px;
            gap: 36px;
          }
        }
        @media (min-width: 1024px) {
          .zw-pm-main {
            grid-template-columns: 1fr 1fr;
            gap: 52px;
            padding: 42px 28px 76px;
          }
        }

        .zw-pm-left-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        @media (min-width: 1024px) {
          .zw-pm-left-col {
            position: sticky;
            top: 94px;
          }
        }

        .zw-pm-stage {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          aspect-ratio: 1;
          background: #F3EFEA;
          border: 1px solid rgba(231, 174, 175, 0.52);
          box-shadow: 0 26px 64px -22px rgba(26, 23, 21, 0.16);
          transition: border-color 0.35s ease, box-shadow 0.4s ease;
        }
        @media (min-width: 768px) {
          .zw-pm-stage {
            border-radius: 28px;
          }
        }
        .zw-pm-stage:hover {
          border-color: rgba(212, 69, 21, 0.45);
          box-shadow: 0 30px 72px -18px rgba(26, 23, 21, 0.22),
                      0 10px 28px -10px rgba(212, 69, 21, 0.16);
        }
        .zw-pm-right-col {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .zw-pm-price-box {
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.52);
          border-radius: 20px;
          padding: 18px;
          box-shadow: 0 14px 36px -16px rgba(26, 23, 21, 0.08);
        }
        @media (min-width: 768px) {
          .zw-pm-price-box {
            padding: 22px 24px;
            border-radius: 22px;
          }
        }

        .zw-pm-amazon-cta {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          min-height: 52px;
          padding: 7px 7px 7px 24px;
          border-radius: 100px;
          background: linear-gradient(135deg, #D44515 0%, #B8370C 100%);
          border: 1px solid rgba(255, 224, 198, 0.4);
          color: #FFFFFF;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 14px 32px -8px rgba(212, 69, 21, 0.55),
                      inset 0 1px 0 rgba(255, 255, 255, 0.24);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .zw-pm-amazon-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          background: #1A1715;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }
        .zw-pm-amazon-cta::after {
          content: "";
          position: absolute;
          top: 0;
          left: -130%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            105deg,
            transparent 0%,
            rgba(255, 255, 255, 0.32) 50%,
            transparent 100%
          );
          transform: skewX(-20deg);
          transition: left 0.72s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
          z-index: 1;
        }
        .zw-pm-amazon-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 18px 36px -8px rgba(26, 23, 21, 0.4);
        }
        .zw-pm-amazon-cta:hover::before {
          transform: scaleX(1);
        }
        .zw-pm-amazon-cta:hover::after {
          left: 150%;
        }

        .zw-pm-amazon-badge {
          position: relative;
          z-index: 2;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #FFFFFF;
          color: #D44515;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .zw-pm-amazon-cta:hover .zw-pm-amazon-badge {
          background: #D44515;
          color: #FFFFFF;
          transform: rotate(45deg);
        }

        .zw-pm-wa-cta {
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
          min-height: 50px;
          padding: 6px 6px 6px 24px;
          border-radius: 100px;
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.75);
          color: #1A1715;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 8px 22px -8px rgba(26, 23, 21, 0.09);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                      color 0.32s ease,
                      border-color 0.32s ease;
        }
        .zw-pm-wa-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          background: #1A1715;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }
        .zw-pm-wa-cta:hover {
          color: #FAF8F5;
          border-color: #1A1715;
          transform: translateY(-2px);
        }
        .zw-pm-wa-cta:hover::before {
          transform: scaleX(1);
        }

        .zw-pm-wa-badge {
          position: relative;
          z-index: 2;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #FAF8F5;
          border: 1px solid rgba(231, 174, 175, 0.65);
          color: #D44515;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .zw-pm-wa-cta:hover .zw-pm-wa-badge {
          background: #D44515;
          border-color: #D44515;
          color: #FFFFFF;
          transform: rotate(45deg);
        }

        .zw-pm-info-card {
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.48);
          border-radius: 20px;
          padding: 20px 18px;
          box-shadow: 0 12px 32px -16px rgba(26, 23, 21, 0.06);
        }
        @media (min-width: 768px) {
          .zw-pm-info-card {
            padding: 24px 26px;
            border-radius: 22px;
          }
        }

        .zw-pm-mobile-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 50;
          padding: 10px 14px calc(10px + env(safe-area-inset-bottom, 0px));
          background: rgba(250, 248, 245, 0.96);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-top: 1px solid rgba(231, 174, 175, 0.55);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-shadow: 0 -10px 30px -10px rgba(26, 23, 21, 0.14);
        }
        @media (min-width: 768px) {
          .zw-pm-mobile-bar {
            display: none;
          }
        }

        .zw-pm-related-wrap {
          max-width: 1320px;
          margin: 0 auto;
          padding: 12px 16px 48px;
        }
        @media (min-width: 768px) {
          .zw-pm-related-wrap {
            padding: 16px 28px 60px;
          }
        }

        .zw-pm-related-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (min-width: 960px) {
          .zw-pm-related-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 18px;
          }
        }
      `}</style>

      <div
        ref={scrollContainerRef}
        data-lenis-prevent="true"
        className="zw-pm-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        onKeyDown={keepDialogFocus}
      >
        <header className="zw-pm-header">
          <div className="zw-pm-header-inner">
            <div className="zw-pm-brand-row">
              <button
                type="button"
                onClick={onGoHome || onClose}
                title={t("quickViewModal.goToHome")}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <img
                  src="/logo.jpeg"
                  alt="Zoowill Equestrian"
                  style={{
                    height: 38,
                    width: "auto",
                    objectFit: "contain",
                    mixBlendMode: "multiply",
                    display: "block",
                  }}
                />
              </button>

              <nav className="zw-pm-breadcrumb" aria-label={t("quickViewModal.breadcrumb")}>
                <button type="button" onClick={onGoHome || onClose} className="zw-pm-crumb-btn">{t("quickViewModal.home")}</button>
                <ChevronRight size={12} style={{ color: "#B8AEA6", flexShrink: 0 }} />
                <button
                  type="button"
                  onClick={() => (onGoToCategory ? onGoToCategory(categoryId) : onClose())}
                  className="zw-pm-crumb-btn"
                  style={{ textTransform: "uppercase", letterSpacing: "0.06em" }}
                >
                  {categoryLabel}
                </button>
                {primarySub && (
                  <>
                    <ChevronRight size={12} style={{ color: "#B8AEA6", flexShrink: 0 }} />
                    <button
                      type="button"
                      onClick={() =>
                        onGoToCategory
                          ? onGoToCategory(categoryId, primarySub.id)
                          : onClose()
                      }
                      className="zw-pm-crumb-btn"
                    >
                      {nav(primarySub.label)}
                    </button>
                  </>
                )}
                <ChevronRight size={12} className="zw-pm-crumb-tail" style={{ color: "#B8AEA6", flexShrink: 0 }} />
                <span
                  className="zw-pm-crumb-current"
                  aria-current="page"
                  style={{
                    color: "#1A1715",
                    fontWeight: 600,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    maxWidth: 260,
                  }}
                >
                  {name}
                </span>
              </nav>
            </div>

            <div className="zw-detail-actions" style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <CurrencySelector />
              <LanguageSelector />
              <button
                type="button"
                onClick={handleShare}
                title={t("quickViewModal.copyLink")}
                className={`zw-pm-pill-btn ${copied ? "is-copied" : ""}`}
              >
                {copied ? <Check size={13} /> : <Share2 size={13} />}
                <span className="hidden sm:inline">{copied ? t("quickViewModal.copied") : t("quickViewModal.share")}</span>
              </button>

              <button type="button" onClick={onClose} className="zw-pm-pill-btn zw-pm-back-to-catalogue" aria-label={t("quickViewModal.backToCatalogue")}>
                <ArrowLeft size={14} />
                <span className="hidden md:inline">{t("quickViewModal.backToCatalogue2")}</span>
                <span className="inline md:hidden">{t("quickViewModal.back")}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={t("quickViewModal.closeProductView")}
                className="zw-pm-close-circle"
              >
                <X size={17} strokeWidth={1.9} />
              </button>
            </div>
          </div>
        </header>

        <main className="zw-pm-main">
          <div className="zw-pm-left-col">
            <div className="zw-pm-stage">
              <ProductImage product={product} priority />

            </div>
          </div>

          <div className="zw-pm-right-col">
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#736B65",
                  }}
                >
                  {categoryLabel}
                  {primarySub ? ` › ${nav(primarySub.label)}` : ""}
                  &nbsp;·&nbsp; SKU: {product.sku}
                  {product.asin ? ` · ASIN: ${product.asin}` : ""}
                </span>

              </div>

              <h1 id="product-title" tabIndex={-1}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(26px, 3.2vw, 38px)",
                  fontWeight: 500,
                  color: "#1A1715",
                  lineHeight: 1.16,
                  letterSpacing: "-0.01em",
                  marginBottom: 10,
                }}
              >
                {name}
              </h1>

              <p className="zw-detail-caption">{productText(product, "caption")}</p>
              <ProductRating productId={product.id} />
            </div>

            <div className="zw-pm-price-box">
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  flexWrap: "wrap",
                  gap: "8px 12px",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "clamp(26px, 3vw, 34px)",
                    fontWeight: 700,
                    color: "#1A1715",
                    lineHeight: 1,
                  }}
                >
                  {priceText(offer)}
                </span>

                {offer.mrpLabel && (
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 15,
                      color: "#9A8F86",
                      textDecoration: "line-through",
                    }}
                  >
                    {offer.mrpLabel}
                  </span>
                )}

                {offer.discount && (
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#D44515",
                      background: "rgba(212, 69, 21, 0.1)",
                      padding: "3px 10px",
                      borderRadius: 100,
                    }}
                  >
                    {discountText(offer.discount)}
                  </span>
                )}
              </div>

            <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 12,
                  color: "#6B625C",
                  lineHeight: 1.5,
                  marginBottom: 12,
                }}
              >{t("quickViewModal.cataloguePricesAreIndicativeCheck")}</p>

              <div
                style={{
                  paddingTop: 10,
                  borderTop: "1px solid rgba(231, 174, 175, 0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 11.5,
                  color: "#736B65",
                }}
              >
                <span>{t("quickViewModal.retailBulkStableEnquiriesWelcome")}</span>
                <span style={{ fontWeight: 700, color: "#1A1715" }}>{t("quickViewModal.availabilityOnEnquiry")}</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              <a
                href={offer.buyUrl || whatsappUrl}
                target="_blank"
                rel={offer.buyUrl ? "sponsored noopener noreferrer" : "noopener noreferrer"}
                className="zw-pm-amazon-cta"
              >
                <span
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <ShoppingBag size={16} strokeWidth={2} />
                  <span>{buyText(offer)}</span>
                </span>
                <span className="zw-pm-amazon-badge" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.2} />
                </span>
              </a>

              {offer.buyUrl && <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zw-pm-wa-cta"
              >
                <span
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <MessageCircle
                    size={16}
                    strokeWidth={2}
                    style={{ color: "#D44515" }}
                  />
                  <span>{t("quickViewModal.askAboutThisProductOn")}</span>
                </span>
                <span className="zw-pm-wa-badge" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.1} />
                </span>
              </a>}

              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 11.5,
                  color: "#736B65",
                  lineHeight: 1.55,
                  textAlign: "center",
                  padding: "2px 6px 0",
                }}
              >{t("quickViewModal.theSellerSetsTheFinal")}</p>
            </div>

            <section className="zw-pm-info-card" aria-labelledby="product-overview">
              <h2 id="product-overview" className="zw-product-section-heading">{t("quickViewModal.productOverview")}</h2>
              <p className="zw-product-overview">{productText(product, "description")}</p>
            </section>

            <section className="zw-pm-info-card" aria-labelledby="product-specs">
              <h2 id="product-specs"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#1A1715",
                  marginBottom: 14,
                }}
              >
                <Layers size={14} style={{ color: "#D44515" }} />
                <span>{t("quickViewModal.keyFeaturesSpecifications")}</span>
              </h2>

              <ProductSpecifications product={product} />
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13,
                  lineHeight: 1.58,
                  color: "#524A44",
                }}
              >
                {product.highlights.map((spec, i) => (
                  <li
                    key={i}
                    style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#D44515",
                        marginTop: 7,
                        flexShrink: 0,
                      }}
                    />
                    <span>{productText(product, `highlights.${i}`, spec)}</span>
                  </li>
                ))}
                <li style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#D44515",
                      marginTop: 7,
                      flexShrink: 0,
                    }}
                  />
                  <span>
                    <strong>{t("quickViewModal.manufacturer")}</strong>{" "}
                    {product.manufacturer || CATALOGUE_META.manufacturer},{" "}
                    {product.countryOfOrigin ? productText(product, "countryOfOrigin") : CATALOGUE_META.origin}.
                  </span>
                </li>
                {product.partNumber && (
                  <li style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#D44515",
                        marginTop: 7,
                        flexShrink: 0,
                      }}
                    />
                    <span>
                      <strong>{t("quickViewModal.partReference")}</strong> {product.partNumber}
                    </span>
                  </li>
                )}
              </ul>
            </section>

            {product.fitNote && (
              <section className="zw-pm-info-card" aria-labelledby="product-fit">
                <h2 id="product-fit" className="zw-product-section-heading">{t("quickViewModal.fitAndMeasurements")}</h2>
                <p className="zw-product-overview">{productText(product, "fitNote")}</p>
              </section>
            )}

            {product.sizeGuide && (
              <section aria-label={t("quickViewModal.sizeGuide")}>
                <h2>{t("quickViewModal.sizeGuide")}</h2>
                <p className="zw-product-overview">{productText(product, "sizeGuide.flatMeasurements", product.sizeGuide.flatMeasurements)}</p>
                <p className="zw-product-overview">{t("quickViewModal.compareYourChestWaistAnd")}</p>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", textAlign: "left", borderCollapse: "collapse", fontSize: 13 }}>
                    <caption style={{ textAlign: "left", padding: "8px 0" }}>{t("quickViewModal.bodyMeasurementsInCm")}</caption>
                    <thead>
                      <tr>
                        {["size", "chest", "waist", "overShoulder"].map((label) => (
                          <th key={label} scope="col" style={{ padding: "8px" }}>{t(`quickViewModal.measurement.${label}`)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {product.sizeGuide.rows.map(({ size, chest, waist, overShoulder }) => (
                        <tr key={size} style={{ borderTop: "1px solid #E7DCD6" }}>
                          <th scope="row" style={{ padding: "8px" }}>{size}</th>
                          {[chest, waist, overShoulder].map((range, index) => (
                            <td key={index} style={{ padding: "8px", whiteSpace: "nowrap" }}>{range}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <ProductReviews product={product} />
          </div>
        </main>

        {relatedProducts.length > 0 && (
          <section className="zw-pm-related-wrap" aria-label={t("quickViewModal.youMayAlsoLike")}>
            <div
              style={{
                borderTop: "1px solid rgba(231, 174, 175, 0.42)",
                paddingTop: 28,
                marginBottom: 18,
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 10,
              }}
            >
              <div>
                <span
                  style={{
                    display: "block",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: 17,
                    fontWeight: 500,
                    color: "#D44515",
                  }}
                >
                  {t("quickViewModal.relatedFrom", { category: primarySub ? nav(primarySub.label) : categoryLabel })}
                </span>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(24px, 3vw, 32px)",
                    fontWeight: 400,
                    color: "#1A1715",
                    lineHeight: 1.15,
                  }}
                >{t("quickViewModal.youMayAlsoLike2")}</h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  onGoToCategory
                    ? onGoToCategory(categoryId, primarySub?.id || null)
                    : onClose()
                }
                className="zw-pm-pill-btn"
              >
                <span>{t("quickViewModal.viewAll", { category: primarySub ? nav(primarySub.label) : categoryLabel })}</span>
              </button>
            </div>

            <div className="zw-pm-related-grid">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onView={(chosen) => {
                    if (onViewProduct) {
                      onViewProduct(chosen);
                    } else {
                      openProductHash(chosen.id);
                    }
                  }}
                />
              ))}
            </div>
          </section>
        )}

        <footer
          style={{
            background: "#F3EFEA",
            borderTop: "1px solid rgba(231, 174, 175, 0.45)",
            padding: "20px 24px",
          }}
        >
          <div
            style={{
              maxWidth: 1320,
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src="/logo.jpeg"
                alt="Zoowill"
                style={{
                  height: 32,
                  width: "auto",
                  objectFit: "contain",
                  mixBlendMode: "multiply",
                }}
              />
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 12,
                  color: "#6B625C",
                }}
              >{t("quickViewModal.zoowillEquestrianHarshInternationalCrafted")}</p>
            </div>

            <button type="button" onClick={onClose} className="zw-pm-pill-btn">
              <ArrowLeft size={14} />
              <span>{t("quickViewModal.backToFullCatalogue")}</span>
            </button>
          </div>
        </footer>

        <div className="zw-pm-mobile-bar">
          <div style={{ minWidth: 0 }}>
            <span
              style={{
                display: "block",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 9.5,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#736B65",
              }}
            >
              {t("quickViewModal.price", { currency })}
            </span>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: "#1A1715",
              }}
            >
              {priceText(offer)}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {offer.buyUrl && <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("quickViewModal.askAboutThisProductOn")}
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(231, 174, 175, 0.7)",
                color: "#D44515",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <MessageCircle size={18} strokeWidth={2} />
            </a>}

            <a
              href={offer.buyUrl || whatsappUrl}
              target="_blank"
              rel={offer.buyUrl ? "sponsored noopener noreferrer" : "noopener noreferrer"}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                height: 42,
                padding: "0 18px",
                borderRadius: 100,
                background: "#D44515",
                color: "#FFFFFF",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                whiteSpace: "nowrap",
                boxShadow: "0 8px 20px -6px rgba(212, 69, 21, 0.55)",
              }}
            >
              <ShoppingBag size={14} strokeWidth={2} />
              <span>{buyText(offer)}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
