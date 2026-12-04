import { useEffect, useState, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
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
  navigateToCatalogueFilter,
} from "./data/navigation";

gsap.registerPlugin(ScrollTrigger);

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

    const onKeyDown = (e) => {
      if (e.key === "Escape") onGoToCatalogue();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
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
  const lenisRef = useRef(null);
  const lastCatalogueHashRef = useRef("#featured");

  // Lenis smooth scroll + GSAP ticker sync
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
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

    const onRouteChange = () => {
      recordIfCatalogueHash();
      setProductRoute(parseProductRoute());
      setNotFoundPath(isUnknownPathname());
    };

    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("popstate", onRouteChange);
    return () => {
      window.removeEventListener("hashchange", onRouteChange);
      window.removeEventListener("popstate", onRouteChange);
    };
  }, []);

  // Pause Lenis when fullscreen product or product-not-found overlay is active
  useEffect(() => {
    if (productRoute.isProductRoute) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [productRoute.isProductRoute]);

  const openProduct = useCallback((product) => {
    if (!product) return;
    window.location.hash = `product=${product.id}`;
  }, []);

  // P0 #1: Back to Catalogue, Close (X), and bottom Back button always land directly on #featured (never #about)
  const goToCatalogue = useCallback(() => {
    const targetHash = lastCatalogueHashRef.current || "#featured";
    if (notFoundPath) {
      window.history.pushState(null, "", "/" + targetHash);
      setNotFoundPath(false);
    } else {
      window.location.hash = targetHash;
    }
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
    requestAnimationFrame(() => {
      document.getElementById("featured")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [notFoundPath]);

  // P0 #1 / #7: Breadcrumb Home & Logo always return cleanly to top of home view
  const goHome = useCallback(() => {
    window.history.pushState(null, "", "/#");
    setNotFoundPath(false);
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
    navigateToCatalogueFilter({ categoryId: "all" }, { scroll: false, updateUrl: false });
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }, []);

  const goToCategory = useCallback((catId) => {
    const nextHash = buildCatalogueHash({ categoryId: catId });
    lastCatalogueHashRef.current = nextHash;
    navigateToCatalogueFilter({ categoryId: catId });
    setProductRoute({ isProductRoute: false, requestedId: null, product: null });
  }, []);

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
          <FeaturedCatalogue onView={openProduct} />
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
