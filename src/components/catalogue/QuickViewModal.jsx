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
import { CATALOGUE_META, formatPrice, products } from "../../data/products";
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

const COLOR_MAP = {
  Black: "#1A1715",
  Brown: "#7B4D2A",
  Tan: "#C4956A",
  White: "#F5F5F0",
  Blue: "#3B6998",
  Red: "#B93226",
  Beige: "#D8C3A5",
  Silver: "#A4A4AB",
  Gold: "#C8A84B",
  Bronze: "#8B6914",
  Green: "#3D7A4F",
  Natural: "#D2BA9F",
  Multi: "#E7AEAF",
  Orange: "#D45A15",
  Yellow: "#D9A72E",
  Turquoise: "#2A8C96",
  Grey: "#7E7A76",
  Purple: "#6E4B8A",
  Pink: "#D47A92",
};

export default function ProductModal({ product, contextCategory, onClose, onGoHome, onGoToCategory, onViewProduct }) {
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "");
  const [selectedSize, setSelectedSize]   = useState(product?.sizes?.[0] || "");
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
      window.prompt("Copy the product link", url);
    }
  }, [product.id]);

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
  const categoryLabel = getCategoryLabel(categoryId);
  const primarySub = getProductPrimarySubcategory(product, categoryId);
  const relatedProducts = getRelatedProducts(product, products, 4);

  const waMsg = encodeURIComponent(
    `Hello ZoOwill Equestrian,\n\nI would like to enquire about *${product.name}*:\n` +
      `• Price: ${formatPrice(product.priceINR, product.priceMax)}\n` +
      `${selectedColor ? `• Colour: ${selectedColor}\n` : ""}` +
      `${selectedSize ? `• Size: ${selectedSize}\n` : ""}` +
      `• SKU: ${product.sku}\n` +
      `${product.asin ? `• ASIN: ${product.asin}\n` : ""}` +
      `${product.amazonUrl ? `• Link: ${product.amazonUrl}\n` : ""}\n` +
      `Please share availability, dispatch timeline, and wholesale details.`
  );

  const whatsappUrl = `https://wa.me/916394549702?text=${waMsg}`;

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

        .zw-pm-swatch-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 100px;
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.6);
          color: #1A1715;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.22s ease;
        }
        .zw-pm-swatch-btn:hover {
          border-color: #1A1715;
        }
        .zw-pm-swatch-btn.is-selected {
          background: #1A1715;
          border-color: #1A1715;
          color: #FAF8F5;
          box-shadow: 0 6px 16px -4px rgba(26, 23, 21, 0.3);
        }

        .zw-pm-size-btn {
          min-width: 48px;
          padding: 8px 16px;
          border-radius: 100px;
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.6);
          color: #1A1715;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.22s ease;
        }
        .zw-pm-size-btn:hover {
          border-color: #D44515;
          color: #D44515;
        }
        .zw-pm-size-btn.is-selected {
          background: #D44515;
          border-color: #D44515;
          color: #FFFFFF;
          box-shadow: 0 6px 16px -4px rgba(212, 69, 21, 0.4);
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
                title="Go to Home"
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
                  alt="ZoOwill Equestrian"
                  style={{
                    height: 38,
                    width: "auto",
                    objectFit: "contain",
                    mixBlendMode: "multiply",
                    display: "block",
                  }}
                />
              </button>

              <nav className="zw-pm-breadcrumb" aria-label="Breadcrumb">
                <button type="button" onClick={onGoHome || onClose} className="zw-pm-crumb-btn">
                  Home
                </button>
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
                      {primarySub.label}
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
                  {product.name}
                </span>
              </nav>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <button
                type="button"
                onClick={handleShare}
                title="Copy link"
                className={`zw-pm-pill-btn ${copied ? "is-copied" : ""}`}
              >
                {copied ? <Check size={13} /> : <Share2 size={13} />}
                <span className="hidden sm:inline">{copied ? "Copied" : "Share"}</span>
              </button>

              <button type="button" onClick={onClose} className="zw-pm-pill-btn" aria-label="Back to catalogue">
                <ArrowLeft size={14} />
                <span className="hidden md:inline">Back to Catalogue</span>
                <span className="inline md:hidden">Back</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product view"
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
                  {primarySub ? ` › ${primarySub.label}` : ""}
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
                {product.name}
              </h1>

              <p className="zw-detail-caption">{product.caption}</p>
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
                  {formatPrice(product.priceINR, product.priceMax)}
                </span>

                {product.mrp && product.mrp > product.priceINR && (
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 15,
                      color: "#9A8F86",
                      textDecoration: "line-through",
                    }}
                  >
                    ₹{product.mrp.toLocaleString("en-IN")}
                  </span>
                )}

                {product.discount && (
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
                    {product.discount}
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
              >
                Prices listed in Indian Rupees (INR). Final taxes and delivery details are confirmed on Amazon or via direct enquiry.
              </p>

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
                <span>Retail &amp; bulk stable enquiries welcome</span>
                <span style={{ fontWeight: 700, color: "#1A1715" }}>
                  PAN-India Dispatch
                </span>
              </div>
            </div>

            {product.colors?.length > 0 && (
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 10,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 12,
                  }}
                >
                  <span style={{ fontWeight: 600, color: "#1A1715" }}>
                    Colour:{" "}
                    <span style={{ color: "#D44515", fontWeight: 700 }}>
                      {selectedColor}
                    </span>
                  </span>
                  <span style={{ fontSize: 11, color: "#8C827A" }}>
                    {product.colors.length}{" "}
                    {product.colors.length === 1 ? "Option" : "Options"}
                  </span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {product.colors.map((colorName) => {
                    const isSelected = selectedColor === colorName;
                    return (
                      <button
                        key={colorName}
                        type="button"
                        onClick={() => setSelectedColor(colorName)}
                        className={`zw-pm-swatch-btn ${isSelected ? "is-selected" : ""}`}
                      >
                        <span
                          style={{
                            width: 13,
                            height: 13,
                            borderRadius: "50%",
                            backgroundColor: COLOR_MAP[colorName] || "#C8B6A6",
                            border: "1px solid rgba(0,0,0,0.2)",
                            flexShrink: 0,
                          }}
                        />
                        <span>{colorName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 10,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 12,
                  }}
                >
                  <span style={{ fontWeight: 600, color: "#1A1715" }}>
                    Size / Fit:{" "}
                    <span style={{ color: "#D44515", fontWeight: 700 }}>
                      {selectedSize}
                    </span>
                  </span>
                  <span style={{ fontSize: 11, color: "#8C827A" }}>
                    Select Variant
                  </span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {product.sizes.map((sz) => {
                    const isSelected = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`zw-pm-size-btn ${isSelected ? "is-selected" : ""}`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              <a
                href={product.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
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
                  <span>Buy Now on Amazon</span>
                </span>
                <span className="zw-pm-amazon-badge" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.2} />
                </span>
              </a>

              <a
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
                  <span>Enquire about this Product</span>
                </span>
                <span className="zw-pm-wa-badge" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.1} />
                </span>
              </a>

              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 11.5,
                  color: "#736B65",
                  lineHeight: 1.55,
                  textAlign: "center",
                  padding: "2px 6px 0",
                }}
              >
                Need bulk pricing or custom sizing? Send an enquiry with your selected size and colour.
              </p>
            </div>

            <section className="zw-pm-info-card" aria-labelledby="product-overview">
              <h2 id="product-overview" className="zw-product-section-heading">Product overview</h2>
              <p className="zw-product-overview">{product.description}</p>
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
                <span>Key features &amp; specifications</span>
              </h2>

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
                    <span>{spec}</span>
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
                    <strong>Manufacturer:</strong>{" "}
                    {product.manufacturer || CATALOGUE_META.manufacturer},{" "}
                    {product.countryOfOrigin ? product.countryOfOrigin : CATALOGUE_META.origin}.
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
                      <strong>Part Reference:</strong> {product.partNumber}
                    </span>
                  </li>
                )}
              </ul>
            </section>

            {product.sizeGuide && (
              <section aria-label="Size guide">
                <h2>Size guide</h2>
                <p className="zw-product-overview">{product.sizeGuide.flatMeasurements}</p>
                <p className="zw-product-overview">
                  Compare your chest, waist and over-shoulder measurements with the manufacturer’s size ranges below.
                </p>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", textAlign: "left", borderCollapse: "collapse", fontSize: 13 }}>
                    <caption style={{ textAlign: "left", padding: "8px 0" }}>Body measurements in cm</caption>
                    <thead>
                      <tr>
                        {["Size", "Chest", "Waist", "Over shoulder"].map((label) => (
                          <th key={label} scope="col" style={{ padding: "8px" }}>{label}</th>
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
          <section className="zw-pm-related-wrap" aria-label="You may also like">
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
                  From {primarySub ? primarySub.label : categoryLabel}
                </span>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(24px, 3vw, 32px)",
                    fontWeight: 400,
                    color: "#1A1715",
                    lineHeight: 1.15,
                  }}
                >
                  You May Also Like
                </h2>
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
                <span>View All {primarySub ? primarySub.label : categoryLabel}</span>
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
                alt="ZoOwill"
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
              >
                ZoOwill Equestrian · Harsh International · Crafted for the Horse.
              </p>
            </div>

            <button type="button" onClick={onClose} className="zw-pm-pill-btn">
              <ArrowLeft size={14} />
              <span>Back to Full Catalogue</span>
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
              Price (INR)
            </span>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 16,
                fontWeight: 700,
                color: "#1A1715",
              }}
            >
              {formatPrice(product.priceINR, product.priceMax)}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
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
            </a>

            <a
              href={product.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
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
              <span>Buy on Amazon</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
