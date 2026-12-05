import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronDown,
  ChevronRight,
  SlidersHorizontal,
  RotateCcw,
  Search,
  X,
  ArrowUp,
  ArrowDown,
  Check,
  MessageCircle,
  Home,
} from "lucide-react";
import { products } from "../data/products";
import {
  CATALOGUE_TABS,
  buildCatalogueHash,
  buildCategoryWhatsAppUrl,
  filterProductsByNavSelection,
  getCategoryLabel,
  getCategoryProductCount,
  getCategorySubcategoryChips,
  getNavCategoryById,
  getPageTitleForRoute,
  getSecondarySubcategoryPills,
  isValidCategoryId,
  normalizeCategoryId,
  parseCatalogueHash,
  resolveSubFilterById,
} from "../data/navigation";
import { refreshSmoothScroll, smoothScrollTo } from "../utils/smoothScroll";
import ProductCard from "./ProductCard";

gsap.registerPlugin(ScrollTrigger);

const SORT_OPTIONS = [
  { value: "featured",   label: "Featured" },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating",     label: "Top Rated" },
  { value: "discount",   label: "Highest Savings" },
];

const INITIAL_BATCH = 16;

function parseDiscountPercent(discountStr) {
  if (!discountStr) return 0;
  const match = String(discountStr).match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

function normalizeIncomingFilter(detail) {
  if (!detail) {
    return {
      categoryId: "all",
      subId: null,
      heading: null,
      itemLabel: null,
      shortDesc: null,
      productIds: null,
      requiresConfirmation: false,
      isInvalidCategory: false,
      isInvalidSubcategory: false,
    };
  }
  if (typeof detail === "string") {
    const catId = normalizeCategoryId(detail);
    return {
      categoryId: catId,
      subId: null,
      heading: null,
      itemLabel: null,
      shortDesc: null,
      productIds: null,
      requiresConfirmation: false,
      isInvalidCategory: !isValidCategoryId(catId),
      isInvalidSubcategory: false,
    };
  }

  const rawCat = detail.categoryId || "all";
  const catId = normalizeCategoryId(rawCat);
  const validCat = detail.isInvalidCategory ? false : isValidCategoryId(catId);

  if (detail.subId && !detail.isInvalidSubcategory) {
    const resolved = resolveSubFilterById(detail.subId, catId !== "all" ? catId : null);
    if (resolved) {
      return {
        ...resolved,
        requiresConfirmation: Boolean(detail.requiresConfirmation ?? resolved.requiresConfirmation),
        isInvalidCategory: !validCat,
        isInvalidSubcategory: false,
      };
    }
    return {
      categoryId: catId,
      subId: detail.subId,
      heading: detail.heading || null,
      itemLabel: detail.itemLabel || detail.subId,
      shortDesc: detail.shortDesc || null,
      productIds: [],
      requiresConfirmation: Boolean(detail.requiresConfirmation),
      isInvalidCategory: !validCat,
      isInvalidSubcategory: !Array.isArray(detail.productIds),
    };
  }

  return {
    categoryId: catId,
    subId: detail.subId || null,
    heading: detail.heading || null,
    itemLabel: detail.itemLabel || null,
    shortDesc: detail.shortDesc || null,
    productIds: Array.isArray(detail.productIds) ? detail.productIds : null,
    requiresConfirmation: Boolean(detail.requiresConfirmation),
    isInvalidCategory: Boolean(detail.isInvalidCategory) || !validCat,
    isInvalidSubcategory: Boolean(detail.isInvalidSubcategory),
  };
}

function getFilterIdentityKey(filterState, search = "") {
  return [
    filterState?.categoryId || "all",
    filterState?.subId || "",
    search?.trim() || "",
    filterState?.isInvalidCategory ? "1" : "0",
    filterState?.isInvalidSubcategory ? "1" : "0",
  ].join("|");
}

function readInitialStateFromLocation() {
  const hash = window.location.hash;
  if (hash && !hash.startsWith("#product=")) {
    const fromHash = parseCatalogueHash(hash);
    if (fromHash) {
      return {
        filter: normalizeIncomingFilter(fromHash),
        query: fromHash.searchQuery || "",
        fromHash: true,
      };
    }
  }
  let pendingMountScroll = false;
  try {
    pendingMountScroll = sessionStorage.getItem("zw_pending_scroll") === "1";
    if (pendingMountScroll) {
      sessionStorage.removeItem("zw_pending_scroll");
    }
    const savedFilter = sessionStorage.getItem("zw_filter");
    const savedCat = sessionStorage.getItem("zw_cat");
    if (savedFilter) {
      sessionStorage.removeItem("zw_filter");
      sessionStorage.removeItem("zw_cat");
      const parsed = JSON.parse(savedFilter);
      return {
        filter: normalizeIncomingFilter(parsed),
        query: parsed?.searchQuery || "",
        fromHash: pendingMountScroll,
      };
    }
    if (savedCat) {
      sessionStorage.removeItem("zw_cat");
      return {
        filter: normalizeIncomingFilter(savedCat),
        query: "",
        fromHash: pendingMountScroll,
      };
    }
  } catch {
    /* noop */
  }
  return {
    filter: normalizeIncomingFilter(null),
    query: "",
    fromHash: pendingMountScroll,
  };
}

export default function FeaturedCatalogue({ onView, isOverlayRoute = false }) {
  const [initialState] = useState(readInitialStateFromLocation);
  const [activeFilter, setActiveFilter]     = useState(initialState.filter);
  const [searchQuery, setSearchQuery]       = useState(initialState.query);
  const [priceFilter, setPriceFilter]       = useState("all");
  const [sort, setSort]                     = useState("featured");
  const [sortOpen, setSortOpen]             = useState(false);
  const [visibleCount, setVisibleCount]     = useState(INITIAL_BATCH);
  const [scrollTick, setScrollTick]         = useState(0);

  const activeCategory = activeFilter.categoryId;
  const activeKeyRef = useRef(getFilterIdentityKey(initialState.filter, initialState.query));
  const pendingScrollImmediateRef = useRef(false);

  const sectionRef   = useRef(null);
  const topAnchorRef = useRef(null);
  const gridRef      = useRef(null);
  const sortRef      = useRef(null);
  const tabsWrapRef  = useRef(null);

  useEffect(() => {
    activeKeyRef.current = getFilterIdentityKey(activeFilter, searchQuery);
  }, [activeFilter, searchQuery]);

  // Update browser document.title for category/subcategory views unless overridden by modal/404
  useEffect(() => {
    if (isOverlayRoute) return;
    document.title = getPageTitleForRoute({ activeFilter });
  }, [activeFilter, isOverlayRoute]);

  const syncUrlToFilter = (nextFilter, nextSearch = "") => {
    const nextHash = buildCatalogueHash({ ...nextFilter, searchQuery: nextSearch });
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", window.location.pathname + nextHash);
    }
  };

  // Direct load or reload with #featured or #category=... lands immediately on #zw-catalogue-top
  useEffect(() => {
    if (isOverlayRoute) return undefined;
    const h = window.location.hash;
    if (
      initialState.fromHash &&
      (h.startsWith("#featured") || h.startsWith("#category="))
    ) {
      const raf = requestAnimationFrame(() => {
        refreshSmoothScroll();
        smoothScrollTo(topAnchorRef.current || sectionRef.current || "#featured", {
          immediate: true,
        });
      });
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [initialState.fromHash, isOverlayRoute]);

  // Post-render scroll synchronization so Lenis measures exact height AFTER filter/grid renders
  useEffect(() => {
    if (scrollTick === 0 || isOverlayRoute) return undefined;
    const immediate = pendingScrollImmediateRef.current;
    pendingScrollImmediateRef.current = false;

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        refreshSmoothScroll();
        smoothScrollTo(topAnchorRef.current || sectionRef.current || "#featured", {
          immediate,
        });
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [scrollTick, isOverlayRoute]);

  // Listen to zw:filterCategory custom events and hashchange / popstate (preserving state on back from product!)
  useEffect(() => {
    const handler = (e) => {
      if (e.detail) {
        const nextFilter = normalizeIncomingFilter(e.detail);
        const nextSearch =
          typeof e.detail === "object" && e.detail.searchQuery ? e.detail.searchQuery : "";
        const nextKey = getFilterIdentityKey(nextFilter, nextSearch);

        setActiveFilter(nextFilter);
        setSearchQuery(nextSearch);
        if (nextKey !== activeKeyRef.current) {
          setPriceFilter("all");
          setVisibleCount(INITIAL_BATCH);
        }
        try {
          sessionStorage.removeItem("zw_pending_scroll");
        } catch {
          /* noop */
        }
        if (e.detail._shouldScroll) {
          pendingScrollImmediateRef.current = false;
          setScrollTick((t) => t + 1);
        }
      }
    };

    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#product=")) return;

      const parsed = parseCatalogueHash(hash);
      if (parsed) {
        const nextFilter = normalizeIncomingFilter(parsed);
        const nextSearch = parsed.searchQuery || "";
        const nextKey = getFilterIdentityKey(nextFilter, nextSearch);

        setActiveFilter(nextFilter);
        setSearchQuery(nextSearch);
        if (nextKey !== activeKeyRef.current) {
          setPriceFilter("all");
          setVisibleCount(INITIAL_BATCH);
          pendingScrollImmediateRef.current = false;
          setScrollTick((t) => t + 1);
        }
      } else if (!hash || hash === "#") {
        const defaultFilter = normalizeIncomingFilter(null);
        setActiveFilter(defaultFilter);
        setSearchQuery("");
        setPriceFilter("all");
        setSort("featured");
        setVisibleCount(INITIAL_BATCH);
      }
    };

    window.addEventListener("zw:filterCategory", handler);
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("zw:filterCategory", handler);
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const wrap = tabsWrapRef.current;
    if (!wrap) return;
    const activeBtn = wrap.querySelector('[data-active="true"]');
    if (activeBtn) {
      const targetLeft =
        activeBtn.offsetLeft - wrap.clientWidth / 2 + activeBtn.offsetWidth / 2;
      wrap.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    for (const tab of CATALOGUE_TABS) {
      counts[tab.id] = getCategoryProductCount(products, tab.id);
    }
    return counts;
  }, []);

  const activeCategoryObj = getNavCategoryById(activeCategory);
  const activeSubInfo = useMemo(
    () =>
      activeFilter.subId && !activeFilter.isInvalidSubcategory
        ? resolveSubFilterById(activeFilter.subId, activeCategory !== "all" ? activeCategory : null)
        : null,
    [activeFilter.subId, activeFilter.isInvalidSubcategory, activeCategory]
  );

  const subcategoryChips = useMemo(
    () =>
      activeCategory !== "all" && !activeFilter.isInvalidCategory
        ? getCategorySubcategoryChips(activeCategory, products)
        : [],
    [activeCategory, activeFilter.isInvalidCategory]
  );

  const secondarySubPills = useMemo(
    () =>
      activeCategory !== "all" &&
      activeFilter.subId &&
      !activeFilter.isInvalidCategory &&
      !activeFilter.isInvalidSubcategory
        ? getSecondarySubcategoryPills(activeCategory, activeFilter.subId, products)
        : [],
    [activeCategory, activeFilter.subId, activeFilter.isInvalidCategory, activeFilter.isInvalidSubcategory]
  );

  const baseList = useMemo(
    () => filterProductsByNavSelection(products, activeFilter),
    [activeFilter]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = baseList.filter((p) => {
      if (priceFilter === "under500" && p.priceINR > 500) {
        return false;
      }
      if (priceFilter === "bestDeal" && parseDiscountPercent(p.discount) < 55) {
        return false;
      }
      if (q) {
        const inName     = p.name?.toLowerCase().includes(q);
        const inDesc     = p.description?.toLowerCase().includes(q);
        const inSku      = p.sku?.toLowerCase().includes(q);
        const inAsin     = p.asin?.toLowerCase().includes(q);
        const inCat      = p.category?.toLowerCase().includes(q);
        const inCatLabel = getCategoryLabel(p.category).toLowerCase().includes(q);
        const inSubs     = p.subcategories?.some((s) => s.toLowerCase().includes(q));
        const inColors   = p.colors?.some((c) => c.toLowerCase().includes(q));
        return inName || inDesc || inSku || inAsin || inCat || inCatLabel || inSubs || inColors;
      }
      return true;
    });

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.priceINR - b.priceINR);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.priceINR - a.priceINR);
    } else if (sort === "rating") {
      list = [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sort === "discount") {
      list = [...list].sort(
        (a, b) => parseDiscountPercent(b.discount) - parseDiscountPercent(a.discount)
      );
    }

    return list;
  }, [baseList, searchQuery, priceFilter, sort]);

  const displayedProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  // Clear Filters only clears search, quick price filters, and sort (keeps category/subcategory!)
  const hasToolbarRefinements =
    searchQuery.trim() !== "" || priceFilter !== "all" || sort !== "featured";

  const isInvalidSelection =
    Boolean(activeFilter.isInvalidCategory) || Boolean(activeFilter.isInvalidSubcategory);

  const isComingSoonEmpty =
    !isInvalidSelection &&
    baseList.length === 0 &&
    Boolean(activeFilter.subId) &&
    (Boolean(activeFilter.requiresConfirmation) || Boolean(activeSubInfo?.requiresConfirmation));

  // Page header copy tailored dynamically to All / Category / Subcategory / Invalid view
  const scopeLabel = isInvalidSelection
    ? "Collection Not Found"
    : activeFilter.subId && (activeSubInfo?.itemLabel || activeFilter.itemLabel)
      ? activeSubInfo?.itemLabel || activeFilter.itemLabel
      : activeCategoryObj
        ? activeCategoryObj.label
        : "Explore the Full Range";

  const scopeEyebrow = isInvalidSelection
    ? "Unavailable Collection"
    : activeCategoryObj && activeFilter.subId
      ? activeCategoryObj.label
      : activeCategoryObj
        ? `Category ${activeCategoryObj.num}`
        : "The ZoOwill Collection";

  const scopeDescription = isInvalidSelection
    ? "The requested category or subcategory link could not be found in our current catalogue."
    : activeSubInfo?.shortDesc ||
      activeCategoryObj?.shortDesc ||
      "From handcrafted Kashmiri Kathis and English saddlery to everyday stable essentials — browse our complete equestrian catalogue built for modern horse care.";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".feat-heading",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current.querySelectorAll(".prod-card-wrap"),
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, stagger: 0.025, duration: 0.42, ease: "power2.out" }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [activeFilter, sort, priceFilter, visibleCount]);

  const handleCategoryChange = (catId) => {
    const nextFilter = normalizeIncomingFilter({ categoryId: catId });
    setActiveFilter(nextFilter);
    setPriceFilter("all");
    setVisibleCount(INITIAL_BATCH);
    syncUrlToFilter(nextFilter, searchQuery);
    pendingScrollImmediateRef.current = false;
    setScrollTick((t) => t + 1);
    window.dispatchEvent(
      new CustomEvent("zw:filterCategory", {
        detail: { categoryId: catId, subId: null, itemLabel: null, searchQuery },
      })
    );
  };

  const handleSubcategoryChange = (subId) => {
    if (!subId) {
      clearSubFilter();
      return;
    }
    const resolved = resolveSubFilterById(subId, activeCategory);
    const nextFilter = normalizeIncomingFilter(
      resolved || { categoryId: activeCategory, subId }
    );
    setActiveFilter(nextFilter);
    setPriceFilter("all");
    setVisibleCount(INITIAL_BATCH);
    syncUrlToFilter(nextFilter, searchQuery);
    pendingScrollImmediateRef.current = false;
    setScrollTick((t) => t + 1);
  };

  const clearSubFilter = () => {
    const nextFilter = normalizeIncomingFilter({ categoryId: activeCategory });
    setActiveFilter(nextFilter);
    setVisibleCount(INITIAL_BATCH);
    syncUrlToFilter(nextFilter, searchQuery);
  };

  const clearToolbarRefinements = () => {
    setSearchQuery("");
    setPriceFilter("all");
    setSort("featured");
    setVisibleCount(INITIAL_BATCH);
    syncUrlToFilter(activeFilter, "");
  };

  const resetToAllCatalogue = () => {
    const nextFilter = normalizeIncomingFilter(null);
    setActiveFilter(nextFilter);
    setSearchQuery("");
    setPriceFilter("all");
    setSort("featured");
    setVisibleCount(INITIAL_BATCH);
    syncUrlToFilter(nextFilter, "");
    window.dispatchEvent(
      new CustomEvent("zw:filterCategory", { detail: { categoryId: "all" } })
    );
  };

  const resetHomeAndScrollTop = () => {
    resetToAllCatalogue();
    window.history.replaceState(null, "", window.location.pathname + "#");
    smoothScrollTo(0);
  };

  const scrollToCatalogueTop = () => {
    smoothScrollTo(topAnchorRef.current || sectionRef.current || "#featured");
  };

  // Determine whether current subId belongs inside one of the column groups (for secondary pills highlight)
  const resolvedColumnId = activeSubInfo?.columnId || null;

  return (
    <>
      <style>{`
        @keyframes zwSortPop {
          from {
            opacity: 0;
            transform: translateY(-6px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .zw-feat-sec {
          padding: 36px 12px 68px;
          background: linear-gradient(180deg, #FAF8F5 0%, #F6F1EB 100%);
          border-top: 1px solid rgba(231, 174, 175, 0.3);
          width: 100%;
          overflow-x: clip;
        }
        @media (min-width: 640px) {
          .zw-feat-sec {
            padding: 44px 20px 80px;
          }
        }
        @media (min-width: 1024px) {
          .zw-feat-sec {
            padding: 52px 28px 96px;
          }
        }

        .zw-breadcrumb-nav {
          margin-bottom: 14px;
        }

        .zw-breadcrumb-list {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11.5px;
          color: #736B65;
        }

        .zw-breadcrumb-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: none;
          border: none;
          padding: 2px 4px;
          border-radius: 6px;
          cursor: pointer;
          font-family: inherit;
          font-size: inherit;
          font-weight: 500;
          color: #6B625C;
          text-decoration: none;
          transition: color 0.2s ease, background 0.2s ease;
        }

        .zw-breadcrumb-btn:hover {
          color: #D44515;
          background: rgba(212, 69, 21, 0.06);
        }

        .zw-breadcrumb-btn:focus-visible {
          outline: 2px solid #D44515;
          outline-offset: 2px;
        }

        .zw-header-meta-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px 14px;
          margin-bottom: 8px;
        }

        .zw-count-badge {
          display: inline-flex;
          align-items: center;
          padding: 4px 12px;
          border-radius: 100px;
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.65);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: #1A1715;
        }

        .zw-toolbar-card {
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(231, 174, 175, 0.48);
          border-radius: 22px;
          padding: 12px;
          margin-bottom: 22px;
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 14px 36px -18px rgba(26, 23, 21, 0.1);
        }
        @media (min-width: 768px) {
          .zw-toolbar-card {
            padding: 18px 20px;
            border-radius: 26px;
            margin-bottom: 28px;
          }
        }

        .zw-cat-tabs-scroll {
          display: flex;
          align-items: center;
          gap: 7px;
          overflow-x: auto;
          padding-bottom: 4px;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .zw-cat-tabs-scroll::-webkit-scrollbar {
          display: none;
        }
        @media (min-width: 960px) {
          .zw-cat-tabs-scroll {
            flex-wrap: wrap;
            overflow-x: visible;
            padding-bottom: 0;
            gap: 8px;
          }
        }

        .zw-subcat-strip {
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px dashed rgba(231, 174, 175, 0.42);
        }

        .zw-subcat-label {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8C827A;
          margin-bottom: 8px;
          display: block;
        }

        .zw-subpill-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 13px;
          border-radius: 100px;
          border: 1px solid rgba(231, 174, 175, 0.58);
          background: #FAF8F5;
          color: #4A433D;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
          transition: all 0.22s ease;
        }
        .zw-subpill-btn:hover {
          border-color: rgba(212, 69, 21, 0.55);
          color: #D44515;
          background: #FFFFFF;
        }
        .zw-subpill-btn.active {
          background: #D44515;
          color: #FFFFFF;
          border-color: #D44515;
          font-weight: 600;
          box-shadow: 0 6px 16px -6px rgba(212, 69, 21, 0.45);
        }
        .zw-subpill-count {
          font-size: 10px;
          padding: 0 6px;
          border-radius: 100px;
          background: rgba(26, 23, 21, 0.06);
          color: #6B625C;
          font-weight: 600;
        }
        .zw-subpill-btn.active .zw-subpill-count {
          background: rgba(255, 255, 255, 0.22);
          color: #FFFFFF;
        }

        .zw-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-height: 36px;
          padding: 7px 14px;
          border-radius: 100px;
          border: 1px solid rgba(231, 174, 175, 0.58);
          background: #FFFFFF;
          color: #1A1715;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 0.02em;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .zw-pill-btn:hover {
          border-color: rgba(212, 69, 21, 0.5);
          background: #FFFDFB;
          transform: translateY(-1px);
        }
        .zw-pill-btn.active {
          background: #1A1715;
          color: #FAF8F5;
          border-color: #1A1715;
          box-shadow: 0 8px 20px -6px rgba(26, 23, 21, 0.36);
        }
        .zw-pill-count {
          font-size: 10px;
          padding: 1px 7px;
          border-radius: 100px;
          background: #F3EFEA;
          color: #736B65;
          font-weight: 600;
          transition: all 0.25s ease;
        }
        .zw-pill-btn.active .zw-pill-count {
          background: #D44515;
          color: #FFFFFF;
        }

        .zw-controls-row {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(231, 174, 175, 0.32);
        }
        @media (min-width: 820px) {
          .zw-controls-row {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
          }
        }

        .zw-inline-search {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #FAF8F5;
          border: 1px solid rgba(231, 174, 175, 0.55);
          border-radius: 100px;
          padding: 0 14px;
          height: 40px;
          width: 100%;
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }
        .zw-inline-search:focus-within {
          background: #FFFFFF;
          border-color: #D44515;
          box-shadow: 0 6px 18px -8px rgba(212, 69, 21, 0.28);
        }
        @media (min-width: 820px) {
          .zw-inline-search {
            max-width: 360px;
          }
        }

        .zw-sub-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          flex-wrap: wrap;
        }

        .zw-chip-toggle {
          padding: 7px 13px;
          border-radius: 100px;
          border: 1px solid rgba(231, 174, 175, 0.58);
          background: #FFFFFF;
          color: #5C544E;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.22s ease;
          white-space: nowrap;
        }
        .zw-chip-toggle:hover {
          border-color: rgba(212, 69, 21, 0.45);
          color: #D44515;
        }
        .zw-chip-toggle.active {
          background: #FDF4F4;
          border-color: #D44515;
          color: #D44515;
          font-weight: 600;
        }

        .zw-sort-dropdown {
          position: absolute;
          top: calc(100% + 6px);
          right: 0;
          min-width: 215px;
          z-index: 40;
          background: #FFFFFF;
          border: 1px solid rgba(231, 174, 175, 0.5);
          border-radius: 14px;
          box-shadow: 0 20px 44px -10px rgba(26, 23, 21, 0.16);
          padding: 5px;
          animation: zwSortPop 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .zw-catalogue-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          width: 100%;
        }
        @media (min-width: 640px) {
          .zw-catalogue-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }
        }
        @media (min-width: 960px) {
          .zw-catalogue-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
          }
        }
        @media (min-width: 1200px) {
          .zw-catalogue-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 22px;
          }
        }

        .zw-load-more-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          width: 100%;
          max-width: 340px;
          padding: 6px 6px 6px 20px;
          border-radius: 100px;
          background: linear-gradient(135deg, #25201D 0%, #14110F 100%);
          border: 1px solid rgba(231, 174, 175, 0.35);
          color: #FAF8F5;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: 0 12px 28px -8px rgba(26, 23, 21, 0.38);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.32s ease,
                      border-color 0.3s ease;
        }
        @media (min-width: 640px) {
          .zw-load-more-btn {
            width: auto;
            max-width: none;
            justify-content: center;
            padding: 6px 6px 6px 24px;
          }
        }

        .zw-load-more-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #D44515 0%, #B8370C 100%);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }
        .zw-load-more-btn::after {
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
          transition: left 0.7s cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
          z-index: 1;
        }
        .zw-load-more-btn:hover {
          transform: translateY(-2px);
          border-color: rgba(243, 182, 162, 0.65);
          box-shadow: 0 16px 34px -6px rgba(212, 69, 21, 0.48);
        }
        .zw-load-more-btn:hover::before {
          transform: scaleX(1);
        }
        .zw-load-more-btn:hover::after {
          left: 150%;
        }

        .zw-load-more-badge {
          position: relative;
          z-index: 2;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #FAF8F5;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .zw-load-more-btn:hover .zw-load-more-badge {
          background: #FFFFFF;
          border-color: #FFFFFF;
          color: #D44515;
          transform: translateY(2px);
        }
      `}</style>

      <section id="featured" ref={sectionRef} className="zw-feat-sec">
        <div
          id="zw-catalogue-top"
          ref={topAnchorRef}
          style={{ maxWidth: 1280, margin: "0 auto", width: "100%" }}
        >
          {/* Breadcrumb when inside a Category, Subcategory, or Invalid selection */}
          {(activeCategory !== "all" || activeFilter.subId || isInvalidSelection) && (
            <nav className="zw-breadcrumb-nav" aria-label="Breadcrumb">
              <ol className="zw-breadcrumb-list">
                <li>
                  <button
                    type="button"
                    onClick={resetHomeAndScrollTop}
                    className="zw-breadcrumb-btn"
                  >
                    <Home size={12} strokeWidth={1.9} />
                    <span>Home</span>
                  </button>
                </li>

                <li aria-hidden="true">
                  <ChevronRight size={12} style={{ color: "#B8AEA6" }} />
                </li>

                <li>
                  <button
                    type="button"
                    onClick={resetToAllCatalogue}
                    className="zw-breadcrumb-btn"
                  >
                    <span>Catalogue</span>
                  </button>
                </li>

                {activeCategoryObj && !activeFilter.isInvalidCategory && (
                  <>
                    <li aria-hidden="true">
                      <ChevronRight size={12} style={{ color: "#B8AEA6" }} />
                    </li>
                    <li>
                      {activeFilter.subId ? (
                        <button
                          type="button"
                          onClick={clearSubFilter}
                          className="zw-breadcrumb-btn"
                        >
                          {activeCategoryObj.label}
                        </button>
                      ) : (
                        <span
                          aria-current="page"
                          style={{ color: "#1A1715", fontWeight: 600 }}
                        >
                          {activeCategoryObj.label}
                        </span>
                      )}
                    </li>
                  </>
                )}

                {activeFilter.subId && !isInvalidSelection && (
                  <>
                    <li aria-hidden="true">
                      <ChevronRight size={12} style={{ color: "#B8AEA6" }} />
                    </li>
                    <li>
                      <span
                        aria-current="page"
                        style={{ color: "#1A1715", fontWeight: 600 }}
                      >
                        {activeSubInfo?.itemLabel || activeFilter.itemLabel}
                      </span>
                    </li>
                  </>
                )}

                {isInvalidSelection && (
                  <>
                    <li aria-hidden="true">
                      <ChevronRight size={12} style={{ color: "#B8AEA6" }} />
                    </li>
                    <li>
                      <span
                        aria-current="page"
                        style={{ color: "#D44515", fontWeight: 600 }}
                      >
                        Not Found
                      </span>
                    </li>
                  </>
                )}
              </ol>
            </nav>
          )}

          {/* Category / Subcategory / Catalogue Page Header */}
          <div
            className="feat-heading"
            style={{
              marginBottom: "clamp(20px, 3.2vw, 32px)",
              padding: "0 2px",
            }}
          >
            <div className="zw-header-meta-row">
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "clamp(17px, 1.6vw, 21px)",
                  fontWeight: 500,
                  color: "#D44515",
                }}
              >
                {scopeEyebrow}
              </span>

              {!isInvalidSelection && (
                <span className="zw-count-badge">
                  {baseList.length} {baseList.length === 1 ? "product" : "products"}
                </span>
              )}
            </div>

            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(30px, 4.8vw, 52px)",
                fontWeight: 400,
                color: "#1A1715",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
                marginBottom: 10,
              }}
            >
              {scopeLabel}
            </h2>

            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(13px, 1.05vw, 14.5px)",
                color: "#736B65",
                lineHeight: 1.62,
                maxWidth: 660,
              }}
            >
              {scopeDescription}
            </p>
          </div>

          <div className="zw-toolbar-card">
            {/* Main Category Switcher Tabs */}
            <div ref={tabsWrapRef} className="zw-cat-tabs-scroll">
              {CATALOGUE_TABS.map((cat) => {
                const isActive = !activeFilter.isInvalidCategory && activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-active={isActive}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`zw-pill-btn ${isActive ? "active" : ""}`}
                  >
                    <span>{cat.label}</span>
                    <span className="zw-pill-count">
                      {categoryCounts[cat.id] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subcategory Chips inside a Category View */}
            {subcategoryChips.length > 0 && activeCategoryObj && (
              <div className="zw-subcat-strip">
                <span className="zw-subcat-label">
                  Subcategories in {activeCategoryObj.label}
                </span>
                <div className="zw-cat-tabs-scroll">
                  <button
                    type="button"
                    onClick={clearSubFilter}
                    className={`zw-subpill-btn ${!activeFilter.subId ? "active" : ""}`}
                  >
                    <span>All {activeCategoryObj.label}</span>
                    <span className="zw-subpill-count">
                      {categoryCounts[activeCategory] || 0}
                    </span>
                  </button>

                  {subcategoryChips.map((chip) => {
                    const isChipActive =
                      activeFilter.subId === chip.id ||
                      (Boolean(resolvedColumnId) && resolvedColumnId === chip.id);
                    return (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => handleSubcategoryChange(chip.id)}
                        className={`zw-subpill-btn ${isChipActive ? "active" : ""}`}
                      >
                        <span>{chip.label}</span>
                        <span className="zw-subpill-count">{chip.count}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Deeper generic subcategory chips within the active column group */}
                {secondarySubPills.length > 0 && (
                  <div
                    className="zw-cat-tabs-scroll"
                    style={{ marginTop: 8, paddingTop: 6 }}
                  >
                    {secondarySubPills.map((pill) => {
                      const isPillActive = activeFilter.subId === pill.id;
                      return (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() => handleSubcategoryChange(pill.id)}
                          className={`zw-chip-toggle ${isPillActive ? "active" : ""}`}
                          style={{ fontSize: 10.5, padding: "5px 11px" }}
                        >
                          <span>{pill.label}</span>
                          <span style={{ opacity: 0.72, marginLeft: 5 }}>
                            ({pill.count})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Scoped Search, Quick Filters & Sort */}
            <div className="zw-controls-row">
              <div className="zw-inline-search">
                <Search size={14} strokeWidth={1.8} style={{ color: "#D44515", flexShrink: 0 }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(INITIAL_BATCH);
                  }}
                  placeholder={
                    activeCategory !== "all" && !isInvalidSelection
                      ? `Search within ${scopeLabel}...`
                      : "Filter by saddle, brush, girth, SKU..."
                  }
                  aria-label={
                    activeCategory !== "all" && !isInvalidSelection
                      ? `Search within ${scopeLabel}`
                      : "Filter catalogue products"
                  }
                  style={{
                    flex: 1,
                    minWidth: 0,
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 13,
                    color: "#1A1715",
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear filter search"
                    style={{
                      background: "none",
                      border: "none",
                      color: "#736B65",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      padding: 2,
                    }}
                  >
                    <X size={14} strokeWidth={2} />
                  </button>
                )}
              </div>

              <div className="zw-sub-actions">
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => {
                      setPriceFilter((prev) => (prev === "under500" ? "all" : "under500"));
                      setVisibleCount(INITIAL_BATCH);
                    }}
                    className={`zw-chip-toggle ${priceFilter === "under500" ? "active" : ""}`}
                  >
                    Under ₹500
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPriceFilter((prev) => (prev === "bestDeal" ? "all" : "bestDeal"));
                      setVisibleCount(INITIAL_BATCH);
                    }}
                    className={`zw-chip-toggle ${priceFilter === "bestDeal" ? "active" : ""}`}
                  >
                    55%+ Off
                  </button>
                </div>

                <div ref={sortRef} style={{ position: "relative", flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={() => setSortOpen((prev) => !prev)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      height: 36,
                      padding: "0 14px",
                      border: "1px solid rgba(231, 174, 175, 0.65)",
                      borderRadius: 100,
                      background: "#FFFFFF",
                      cursor: "pointer",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 11.5,
                      color: "#1A1715",
                      fontWeight: 500,
                    }}
                  >
                    <SlidersHorizontal size={12.5} strokeWidth={1.8} style={{ color: "#D44515" }} />
                    <span>{SORT_OPTIONS.find((o) => o.value === sort)?.label}</span>
                    <ChevronDown
                      size={13}
                      strokeWidth={1.8}
                      style={{
                        transform: sortOpen ? "rotate(180deg)" : "none",
                        transition: "transform 0.25s ease",
                        color: "#736B65",
                      }}
                    />
                  </button>

                  {sortOpen && (
                    <div className="zw-sort-dropdown">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setSort(opt.value);
                            setSortOpen(false);
                          }}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                            textAlign: "left",
                            padding: "10px 14px",
                            border: "none",
                            borderRadius: 10,
                            cursor: "pointer",
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontSize: 12,
                            fontWeight: sort === opt.value ? 600 : 400,
                            color: sort === opt.value ? "#D44515" : "#1A1715",
                            background: sort === opt.value ? "#FFF6F3" : "transparent",
                          }}
                        >
                          <span>{opt.label}</span>
                          {sort === opt.value && (
                            <Check size={13} strokeWidth={2.2} style={{ color: "#D44515" }} />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Results Counter, Active Sub-Chip & Scoped Clear Filters */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 10,
                marginTop: 10,
                paddingTop: 10,
                borderTop: "1px dashed rgba(231, 174, 175, 0.35)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 11.5,
                    color: "#736B65",
                  }}
                >
                  Showing{" "}
                  <strong style={{ color: "#1A1715", fontWeight: 600 }}>
                    {displayedProducts.length}
                  </strong>{" "}
                  of{" "}
                  <strong style={{ color: "#1A1715", fontWeight: 600 }}>
                    {filtered.length}
                  </strong>{" "}
                  products
                  {activeCategory !== "all" && !isInvalidSelection && (
                    <span> in {scopeLabel}</span>
                  )}
                </p>

                {activeFilter.subId && !isInvalidSelection && (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "3px 10px",
                      borderRadius: 100,
                      background: "#FDF4F4",
                      border: "1px solid rgba(212, 69, 21, 0.32)",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#D44515",
                    }}
                  >
                    <span>
                      {activeCategoryObj ? `${activeCategoryObj.label} › ` : ""}
                      {activeSubInfo?.itemLabel || activeFilter.itemLabel}
                    </span>
                    <button
                      type="button"
                      onClick={clearSubFilter}
                      aria-label="Clear subcategory filter"
                      style={{
                        background: "none",
                        border: "none",
                        color: "#D44515",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        padding: 0,
                      }}
                    >
                      <X size={12} strokeWidth={2.2} />
                    </button>
                  </span>
                )}
              </div>

              {hasToolbarRefinements && (
                <button
                  type="button"
                  onClick={clearToolbarRefinements}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    background: "none",
                    border: "none",
                    color: "#D44515",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 11.5,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <RotateCcw size={11} strokeWidth={2} />
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {displayedProducts.length > 0 ? (
            <>
              <div ref={gridRef} className="zw-catalogue-grid">
                {displayedProducts.map((product) => (
                  <div key={product.id} className="prod-card-wrap">
                    <ProductCard product={product} onView={onView} />
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: 42,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                {hasMore && (
                  <>
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 16)}
                      className="zw-load-more-btn"
                    >
                      <span style={{ position: "relative", zIndex: 2 }}>
                        Load More ({filtered.length - visibleCount} Remaining)
                      </span>
                      <span className="zw-load-more-badge" aria-hidden="true">
                        <ArrowDown size={15} strokeWidth={2.1} />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setVisibleCount(filtered.length)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#736B65",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: 12,
                        fontWeight: 500,
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                        cursor: "pointer",
                        padding: "4px 8px",
                      }}
                    >
                      Show all {filtered.length} products
                    </button>
                  </>
                )}

                {visibleCount > INITIAL_BATCH && (
                  <button
                    type="button"
                    onClick={scrollToCatalogueTop}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      background: "#FFFFFF",
                      border: "1px solid rgba(231, 174, 175, 0.65)",
                      borderRadius: 100,
                      padding: "8px 16px",
                      color: "#1A1715",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      marginTop: 4,
                      boxShadow: "0 4px 12px rgba(26, 23, 21, 0.05)",
                    }}
                  >
                    <ArrowUp size={12} strokeWidth={2} style={{ color: "#D44515" }} />
                    <span>Back to Filters</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "52px 24px",
                background: "#FFFFFF",
                borderRadius: 24,
                border: "1px solid rgba(231, 174, 175, 0.45)",
                maxWidth: 540,
                margin: "0 auto",
                boxShadow: "0 20px 50px -15px rgba(26, 23, 21, 0.08)",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 28,
                  fontWeight: 400,
                  color: "#1A1715",
                  marginBottom: 8,
                }}
              >
                {isInvalidSelection
                  ? "Category or Subcategory Not Found"
                  : isComingSoonEmpty
                    ? `${activeSubInfo?.itemLabel || activeFilter.itemLabel} — Coming Soon`
                    : "No Matching Products Found"}
              </h3>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13.5,
                  color: "#736B65",
                  marginBottom: 24,
                  lineHeight: 1.65,
                }}
              >
                {isInvalidSelection
                  ? "This category or subcategory link is not recognized in our catalogue. Browse our full collection or view all categories below."
                  : isComingSoonEmpty
                    ? `Products for ${activeSubInfo?.itemLabel || activeFilter.itemLabel} under ${activeCategoryObj?.label || "this collection"} are coming soon. Enquire on WhatsApp for wholesale availability, or browse all items in ${activeCategoryObj?.label || "our catalogue"}.`
                    : `No items in ${scopeLabel} matched your search or price filter. Reset refinements or explore another category.`}
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                {isComingSoonEmpty && (
                  <a
                    href={buildCategoryWhatsAppUrl(
                      activeSubInfo?.itemLabel || activeFilter.itemLabel
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-terra"
                    style={{ textDecoration: "none" }}
                  >
                    <MessageCircle size={15} strokeWidth={1.9} />
                    <span>
                      Enquire About {activeSubInfo?.itemLabel || activeFilter.itemLabel}
                    </span>
                  </a>
                )}

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: 10,
                  }}
                >
                  {hasToolbarRefinements && !isInvalidSelection && (
                    <button
                      type="button"
                      onClick={clearToolbarRefinements}
                      className="zw-chip-toggle active"
                    >
                      Clear Search &amp; Filters
                    </button>
                  )}

                  {activeFilter.subId && activeCategory !== "all" && activeCategoryObj && (
                    <button
                      type="button"
                      onClick={clearSubFilter}
                      className="zw-chip-toggle active"
                    >
                      View All {activeCategoryObj.label}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={resetToAllCatalogue}
                    className="zw-chip-toggle"
                  >
                    View All {products.length} Products
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
