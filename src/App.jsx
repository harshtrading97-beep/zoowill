import { useEffect, useState, useRef, useCallback } from "react";
import { ArrowLeft, Compass, MessageCircle, X } from "lucide-react";
import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import CategoryShowcase from "./components/CategoryShowcase";
import FeaturedCatalogue from "./components/FeaturedCatalogue";
import BestSellers from "./components/BestSellers";
import BrandHeritage from "./components/BrandHeritage";
import Collections from "./components/Collections";
import Footer from "./components/Footer";
import ProductModal from "./components/QuickViewModal";
import MobileMenu from "./components/MobileMenu";
import NotFoundPage from "./components/NotFoundPage";
import { products } from "./data/products";
import {
  WHATSAPP_ENQUIRY_URL,
  buildCatalogueHash,
  getPageTitleForRoute,
  navigateToCatalogueFilter,
} from "./data/navigation";
import {
  acquireScrollLock,
  initSmoothScroll,
  releaseScrollLock,
  smoothScrollTo,
} from "./utils/smoothScroll";

/* ─── Hash & Route Helpers ──────────────────────────────── */
function parseProductRoute() {
  const hash = window.location.hash;
  const match = hash.match(/^#product=([^&#?]+)$/i);
  if (!match) {
    return { isProductRoute: false, requestedId: null, product: null };
  }
  const requestedId = match[1];
  const product = products.find((p) => String(p.id) === requestedId) || null;
  return { isProductRoute: true, requestedId, product };
}

function isUnknownPathname() {
  const path = window.location.pathname;
  return path !== "/" && path !== "/index.html";
}

function ProductNotFoundOverlay({ requestedId, onGoToCatalogue, onGoHome }) {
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

        <button
          type="button"
          onClick={onGoToCatalogue}
          aria-label="Close product not found"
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
            Unavailable Listing · ID #{requestedId}
          </span>

          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(30px, 4.5vw, 42px)",
              fontWeight: 400,
              color: "#1A1715",
              lineHeight: 1.15,
              marginBottom: 12,
            }}
          >
            Product Not Found
          </h1>

          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13.5,
              color: "#6B625C",
              lineHeight: 1.65,
              marginBottom: 26,
            }}
          >
            We couldn&apos;t find a ZoOwill product matching reference <strong>#{requestedId}</strong>. It may have been moved or removed from our current catalogue.
          </p>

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
              <span>Back to Catalogue</span>
            </button>

            <button type="button" onClick={onGoHome} className="btn btn-outline">
              <ArrowLeft size={14} strokeWidth={1.9} />
              <span>Home</span>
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
              <span>Ask us on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [productRoute, setProductRoute] = useState(parseProductRoute);
  const [notFoundPath, setNotFoundPath] = useState(isUnknownPathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastCatalogueHashRef = useRef("#featured");
  const catalogueScrollRestoreRef = useRef({ inCatalogue: false, scrollY: 0 });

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
        catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };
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
  }, []);

  // Sync document title when fullscreen overlay routes are active
  useEffect(() => {
    if (notFoundPath) {
      document.title = "Page Not Found — ZoOwill Equestrian";
      return;
    }
    if (productRoute.isProductRoute) {
      document.title = productRoute.product
        ? getPageTitleForRoute({ product: productRoute.product })
        : "Product Not Found — ZoOwill Equestrian";
    }
  }, [notFoundPath, productRoute]);

  // Pause background smooth scroll when fullscreen product or product-not-found overlay is active
  useEffect(() => {
    if (productRoute.isProductRoute) {
      acquireScrollLock("product-route");
    } else {
      releaseScrollLock("product-route");
    }
    return () => {
      releaseScrollLock("product-route");
    };
  }, [productRoute.isProductRoute]);

  const openProduct = useCallback((product) => {
    if (!product) return;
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
    window.location.hash = `product=${product.id}`;
  }, []);

  // Back / Close returns to the exact same catalogue filter + scroll position when opened from #featured,
  // or scrolls cleanly to #featured when opened from Hero/BestSellers/direct URL
  const goToCatalogue = useCallback(() => {
    const targetHash = lastCatalogueHashRef.current || "#featured";
    const restore = catalogueScrollRestoreRef.current;
    catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };

    if (notFoundPath) {
      window.history.pushState(null, "", "/" + targetHash);
      setNotFoundPath(false);
    } else {
      window.history.pushState(null, "", window.location.pathname + targetHash);
    }
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
    requestAnimationFrame(() => {
      if (restore.inCatalogue) {
        smoothScrollTo(restore.scrollY, { immediate: true });
      } else {
        smoothScrollTo("#zw-catalogue-top");
      }
    });
  }, [notFoundPath]);

  // Breadcrumb Home & Logo return cleanly to top of home view
  const goHome = useCallback(() => {
    catalogueScrollRestoreRef.current = { inCatalogue: false, scrollY: 0 };
    lastCatalogueHashRef.current = "#featured";
    window.history.pushState(null, "", "/#");
    setNotFoundPath(false);
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
    navigateToCatalogueFilter({ categoryId: "all" }, { scroll: false, updateUrl: false });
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

  const isOverlayRoute = Boolean(productRoute.isProductRoute || notFoundPath);

  return (
    <div style={{ background: "#FAF8F5", minHeight: "100vh" }}>
      <Header
        onMobileMenuOpen={() => setMobileMenuOpen(true)}
        onViewProduct={openProduct}
      />

      {notFoundPath ? (
        <main>
          <NotFoundPage onGoHome={goHome} onGoToCatalogue={goToCatalogue} />
        </main>
      ) : (
        <main>
          <HeroSlider />
          <CategoryShowcase />
          <FeaturedCatalogue onView={openProduct} isOverlayRoute={isOverlayRoute} />
          <BestSellers onView={openProduct} />
          <BrandHeritage />
          <Collections />
        </main>
      )}

      <Footer />

      {/* Full-Screen Product Detail Page or Product Not Found State */}
      {productRoute.isProductRoute &&
        (productRoute.product ? (
          <ProductModal
            key={productRoute.product.id}
            product={productRoute.product}
            onClose={goToCatalogue}
            onGoHome={goHome}
            onGoToCategory={goToCategory}
            onViewProduct={openProduct}
          />
        ) : (
          <ProductNotFoundOverlay
            requestedId={productRoute.requestedId}
            onGoToCatalogue={goToCatalogue}
            onGoHome={goHome}
          />
        ))}

      {/* Mobile Nav Accordion Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </div>
  );
}
