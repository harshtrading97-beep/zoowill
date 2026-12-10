import { useLanguage } from "./locales/useLanguage";
import { lazy, Suspense, useEffect, useState, useRef, useCallback } from "react";
import { ArrowLeft, Compass, MessageCircle, X } from "lucide-react";
import Header from "./components/layout/Header";
import HeroSlider from "./components/home/HeroSlider";
import CategoryShowcase from "./components/home/CategoryShowcase";
import FeaturedCatalogue from "./components/catalogue/FeaturedCatalogue";
import ProductLoading from "./components/catalogue/ProductLoading";
import BestSellers from "./components/home/BestSellers";
import BrandHeritage from "./components/home/BrandHeritage";
import Collections from "./components/home/Collections";
import Footer from "./components/layout/Footer";
import MobileMenu from "./components/layout/MobileMenu";
import LanguageSelector from "./components/layout/LanguageSelector";
import NotFoundPage from "./components/pages/NotFoundPage";
import { getProductById, productBelongsToCategory } from "./data/products";
import { applyPageMetadata } from "./utils/pageMetadata";
import { getProductIdFromPath } from "./utils/productRoutes";
import { keepDialogFocus } from "./utils/dialogFocus";
import {
  WHATSAPP_ENQUIRY_URL,
  buildCatalogueHash,
  getPageMetadata,
  openProductHash,
  parseCatalogueHash,
  navigateToCatalogueFilter,
} from "./data/navigation";
import {
  acquireScrollLock,
  initSmoothScroll,
  releaseScrollLock,
  smoothScrollTo,
} from "./utils/smoothScroll";

const ProductModal = lazy(() => import("./components/catalogue/QuickViewModal"));

/* ─── Hash & Route Helpers ──────────────────────────────── */
function parseProductRoute() {
  const hash = window.location.hash;
  const requestedId = getProductIdFromPath(window.location.pathname) ?? hash.match(/^#product=([^&#?]+)$/i)?.[1];
  if (!requestedId) {
    return { isProductRoute: false, requestedId: null, product: null };
  }
  const candidate = getProductById(requestedId);
  const product = String(candidate?.id) === requestedId ? candidate : null;
  const category = window.history.state?.productCategory;
  const contextCategory = category && category !== "all" && productBelongsToCategory(product, category)
    ? category
    : null;
  return { isProductRoute: true, requestedId, product, contextCategory };
}

function isUnknownPathname() {
  const path = window.location.pathname;
  return path !== "/" && path !== "/index.html" && !getProductIdFromPath(path);
}

function ProductNotFoundOverlay({ requestedId, onGoToCatalogue, onGoHome }) {
  const { t } = useLanguage();
  const focusHeading = useCallback((node) => node?.querySelector("h1")?.focus({ preventScroll: true }), []);
  useEffect(() => {
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    acquireScrollLock("product-not-found");

    const onKeyDown = (e) => {
      if (e.key === "Escape") onGoToCatalogue();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      releaseScrollLock("product-not-found");
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onGoToCatalogue]);

  return (
    <div
      data-lenis-prevent="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-not-found-title"
      onKeyDown={keepDialogFocus}
      ref={focusHeading}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#FAF8F5",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
      }}
    >
      <header
        style={{
          padding: "16px 24px",
          borderBottom: "1px solid rgba(231, 174, 175, 0.42)",
          background: "#FAF8F5",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          type="button"
          onClick={onGoHome}
          style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
        >
          <img
            src="/logo.jpeg"
            alt="ZoOwill Equestrian"
            style={{ height: 38, width: "auto", objectFit: "contain", mixBlendMode: "multiply" }}
          />
        </button>

        <LanguageSelector />
        <button
          type="button"
          onClick={onGoToCatalogue}
          aria-label={t("app.closeProductNotFound")}
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "#1A1715",
            border: "none",
            color: "#FAF8F5",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X size={17} strokeWidth={1.9} />
        </button>
      </header>

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            maxWidth: 500,
            width: "100%",
            background: "#FFFFFF",
            border: "1px solid rgba(231, 174, 175, 0.55)",
            borderRadius: 24,
            padding: "40px 26px",
            textAlign: "center",
            boxShadow: "0 20px 52px -18px rgba(26, 23, 21, 0.12)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: 18,
              fontWeight: 600,
              color: "#D44515",
              marginBottom: 8,
            }}
          >
            {t("app.unavailableListing", { id: requestedId })}
          </span>

          <h1 id="product-not-found-title" tabIndex={-1}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(30px, 4.5vw, 42px)",
              fontWeight: 400,
              color: "#1A1715",
              lineHeight: 1.15,
              marginBottom: 12,
            }}
          >{t("app.productNotFound")}</h1>

          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13.5,
              color: "#6B625C",
              lineHeight: 1.65,
              marginBottom: 26,
            }}
          >{t("app.missingProductDescription", { id: requestedId })}</p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <button type="button" onClick={onGoToCatalogue} className="btn btn-terra">
              <Compass size={15} strokeWidth={1.9} />
              <span>{t("app.backToCatalogue")}</span>
            </button>

            <button type="button" onClick={onGoHome} className="btn btn-outline">
              <ArrowLeft size={14} strokeWidth={1.9} />
              <span>{t("app.home")}</span>
            </button>
          </div>

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid rgba(231, 174, 175, 0.3)" }}>
            <a
              href={WHATSAPP_ENQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                color: "#D44515",
                textDecoration: "none",
              }}
            >
              <MessageCircle size={13} strokeWidth={2} />
              <span>{t("app.askUsOnWhatsapp")}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { t } = useLanguage();
  const [productRoute, setProductRoute] = useState(parseProductRoute);
  const [notFoundPath, setNotFoundPath] = useState(isUnknownPathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastCatalogueHashRef = useRef("#featured");
  const catalogueScrollRestoreRef = useRef({ inCatalogue: false, scrollY: 0 });
  const productTriggerRef = useRef(null);

  const restoreCatalogueFocus = useCallback(() => {
    const trigger = productTriggerRef.current;
    if (trigger?.isConnected && !trigger.closest("[inert]") && trigger.getClientRects().length) {
      trigger.focus({ preventScroll: true });
    }
  }, []);

  // Single root Lenis smooth scroll + GSAP ScrollTrigger ticker sync
  useEffect(() => {
    const cleanup = initSmoothScroll();

    const initialHash = window.location.hash;
    if (
      initialHash &&
      !initialHash.startsWith("#product=") &&
      !initialHash.startsWith("#featured") &&
      !initialHash.startsWith("#category=") &&
      initialHash !== "#"
    ) {
      const targetEl = document.getElementById(initialHash.slice(1));
      if (targetEl) {
        requestAnimationFrame(() => {
          smoothScrollTo(targetEl, { immediate: true });
        });
      }
    }

    return cleanup;
  }, []);

  // Track active catalogue hash (never #about / #bestsellers) and handle hash/popstate route changes
  useEffect(() => {
    const recordIfCatalogueHash = () => {
      const h = window.location.hash;
      if (!h && !getProductIdFromPath(window.location.pathname)) lastCatalogueHashRef.current = "#featured";
      if (h === "#featured" || h.startsWith("#featured?") || h.startsWith("#category=")) {
        lastCatalogueHashRef.current = h;
      }
    };
    recordIfCatalogueHash();

    const onFilterUpdate = (e) => {
      if (e.detail) {
        lastCatalogueHashRef.current = buildCatalogueHash(e.detail);
      }
    };

    const onRouteChange = () => {
      recordIfCatalogueHash();
      const nextProd = parseProductRoute();
      if (nextProd.isProductRoute && !catalogueScrollRestoreRef.current.inCatalogue) {
        const featuredEl = document.getElementById("featured");
        const rect = featuredEl?.getBoundingClientRect();
        if (
          rect &&
          rect.top <= window.innerHeight * 0.65 &&
          rect.bottom >= 140 &&
          window.scrollY > 120
        ) {
          catalogueScrollRestoreRef.current = { inCatalogue: true, scrollY: window.scrollY };
        }
      }
      if (!nextProd.isProductRoute) {
        const restore = catalogueScrollRestoreRef.current;
        catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };
        if (restore.inCatalogue) {
          requestAnimationFrame(() => {
            smoothScrollTo(restore.scrollY, { immediate: true });
            restoreCatalogueFocus();
          });
        }
      }
      setProductRoute(nextProd);
      setNotFoundPath(isUnknownPathname());
    };

    window.addEventListener("zw:filterCategory", onFilterUpdate);
    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("popstate", onRouteChange);
    return () => {
      window.removeEventListener("zw:filterCategory", onFilterUpdate);
      window.removeEventListener("hashchange", onRouteChange);
      window.removeEventListener("popstate", onRouteChange);
    };
  }, [restoreCatalogueFocus]);

  useEffect(() => {
    if (notFoundPath || (productRoute.isProductRoute && !productRoute.product)) {
      applyPageMetadata({
        title: `${notFoundPath ? "Page" : "Product"} Not Found — ZoOwill Equestrian`,
        description: "Find equestrian tack and stable essentials in the ZoOwill catalogue.",
        noindex: true,
      });
    } else if (productRoute.product) {
      applyPageMetadata(getPageMetadata({ product: productRoute.product }));
    }
  }, [notFoundPath, productRoute]);

  // Pause background smooth scroll when fullscreen product or product-not-found overlay is active
  useEffect(() => {
    if (productRoute.isProductRoute && !notFoundPath) {
      acquireScrollLock("product-route");
    } else {
      releaseScrollLock("product-route");
    }
    return () => {
      releaseScrollLock("product-route");
    };
  }, [notFoundPath, productRoute.isProductRoute]);

  const openProduct = useCallback((product) => {
    if (!product) return;
    const existingRoute = parseProductRoute();
    if (existingRoute.isProductRoute) {
      openProductHash(product.id, existingRoute.contextCategory);
      return;
    }
    productTriggerRef.current = document.activeElement;
    const featuredEl = document.getElementById("featured");
    const rect = featuredEl?.getBoundingClientRect();
    if (
      rect &&
      rect.top <= window.innerHeight * 0.65 &&
      rect.bottom >= 140 &&
      window.scrollY > 120
    ) {
      catalogueScrollRestoreRef.current = { inCatalogue: true, scrollY: window.scrollY };
    } else {
      catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };
    }
    const h = window.location.hash;
    if (h === "#featured" || h.startsWith("#featured?") || h.startsWith("#category=")) {
      lastCatalogueHashRef.current = h;
    }
    openProductHash(product.id, parseCatalogueHash(h)?.categoryId);
  }, []);

  // Back / Close returns to the exact same catalogue filter + scroll position when opened from #featured,
  // or scrolls cleanly to #featured when opened from Hero/BestSellers/direct URL
  const goToCatalogue = useCallback(() => {
    const targetHash = lastCatalogueHashRef.current || "#featured";
    const restore = catalogueScrollRestoreRef.current;
    catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };

    window.history.pushState(null, "", "/" + targetHash);
    setNotFoundPath(false);
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
    requestAnimationFrame(() => {
      if (restore.inCatalogue) {
        smoothScrollTo(restore.scrollY, { immediate: true });
      } else {
        smoothScrollTo("#zw-catalogue-top");
      }
      restoreCatalogueFocus();
    });
  }, [restoreCatalogueFocus]);

  // Breadcrumb Home & Logo return cleanly to top of home view
  const goHome = useCallback(() => {
    catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };
    lastCatalogueHashRef.current = "#featured";
    if (window.location.pathname !== "/" || window.location.hash) {
      window.history.pushState(null, "", "/");
    }
    setNotFoundPath(false);
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
    navigateToCatalogueFilter({ categoryId: "all" }, { scroll: false, updateUrl: false, reset: true });
    requestAnimationFrame(() => {
      smoothScrollTo(0);
    });
  }, []);

  const goToCategory = useCallback((catId, subId = null) => {
    catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };
    const nextHash = buildCatalogueHash({ categoryId: catId, subId });
    lastCatalogueHashRef.current = nextHash;
    setNotFoundPath(false);
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
    navigateToCatalogueFilter({ categoryId: catId, subId });
  }, []);

  const hasProductOverlay = productRoute.isProductRoute && !notFoundPath;
  const backgroundInert = hasProductOverlay || mobileMenuOpen;
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  return (
    <div style={{ background: "#FAF8F5", minHeight: "100vh" }}>
      <div inert={backgroundInert}>
        <a href="#main-content" className="zw-skip-link">{t("app.skipToContent")}</a>
        <Header
          onMobileMenuOpen={() => setMobileMenuOpen(true)}
          onViewProduct={openProduct}
          onGoHome={goHome}
          isDisabled={backgroundInert}
        />

        <main id="main-content" tabIndex={-1}>
          {notFoundPath ? (
            <NotFoundPage onGoHome={goHome} onGoToCatalogue={goToCatalogue} />
          ) : (
            <>
              <HeroSlider />
              <CategoryShowcase />
              <FeaturedCatalogue onView={openProduct} onGoHome={goHome} isOverlayRoute={hasProductOverlay} />
              <BestSellers onView={openProduct} />
              <BrandHeritage />
              <Collections />
            </>
          )}
        </main>

        <Footer onGoHome={goHome} />
      </div>

      {hasProductOverlay &&
        (productRoute.product ? (
            <Suspense fallback={<ProductLoading product={productRoute.product} onClose={goToCatalogue} />}>
            <ProductModal
              key={productRoute.product.id}
              product={productRoute.product}
              contextCategory={productRoute.contextCategory}
              onClose={goToCatalogue}
              onGoHome={goHome}
              onGoToCategory={goToCategory}
              onViewProduct={openProduct}
            />
          </Suspense>
        ) : (
          <ProductNotFoundOverlay
            requestedId={productRoute.requestedId}
            onGoToCatalogue={goToCatalogue}
            onGoHome={goHome}
          />
        ))}

      <MobileMenu isOpen={mobileMenuOpen} onClose={closeMobileMenu} />
    </div>
  );
}
