// Reusable Main Navbar component with single-owner mega menu state, safe diagonal hover-intent,
// deterministic 1-click chevron toggle, direct category label navigation & keyboard accessibility.
import { useLanguage } from "../../locales/useLanguage";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  NAV_CATEGORIES,
  buildCatalogueHash,
  navigateToCatalogueFilter,
  normalizeCategoryId,
  parseCatalogueHash,
} from "../../data/navigation";
import MegaMenu from "./MegaMenu";
import "./Navigation.css";

const HOVER_OPEN_DELAY_MS = 160;
const HOVER_DIAGONAL_GRACE_MS = 270;
const HOVER_CLOSE_DELAY_MS = 185;
const RECENT_HOVER_CLICK_PIN_MS = 450;

function getRouteActiveCategory() {
  if (typeof window === "undefined") return null;
  const parsed = parseCatalogueHash(window.location.hash);
  if (parsed && parsed.categoryId && parsed.categoryId !== "all" && !parsed.isInvalidCategory) {
    return parsed.categoryId;
  }
  return null;
}

export default function Navbar() {
  const { t, nav } = useLanguage();
  const [activeMegaId, setActiveMegaId] = useState(null);
  const [activeRouteCategory, setActiveRouteCategory] = useState(getRouteActiveCategory);

  const activeMegaRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const openMethodRef = useRef(null); // "hover" | "click" | "keyboard" | null
  const lastOpenedAtRef = useRef(0);
  const chevronPressActionRef = useRef(null); // { catId, action: "open" | "close" } | null
  const recentPointerMovesRef = useRef([]);

  const wrapperRef = useRef(null);
  const keyboardFocusRef = useRef(null);
  const linkRefs = useRef({});
  const chevronRefs = useRef({});

  useLayoutEffect(() => {
    if (!activeMegaId || keyboardFocusRef.current !== activeMegaId) return;
    keyboardFocusRef.current = null;
    const frame = requestAnimationFrame(() => {
      wrapperRef.current?.querySelector(`#zw-mega-${activeMegaId} a`)?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [activeMegaId]);

  useEffect(() => {
    activeMegaRef.current = activeMegaId;
  }, [activeMegaId]);

  const clearTimers = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const setMegaState = (nextId, method = null) => {
    activeMegaRef.current = nextId;
    setActiveMegaId(nextId);
    openMethodRef.current = nextId ? method : null;
    if (nextId) {
      lastOpenedAtRef.current = Date.now();
    }
  };

  const openMegaImmediate = (id, method = "click") => {
    clearTimers();
    setMegaState(id, method);
  };

  const closeMegaNow = (returnFocusToId = null) => {
    clearTimers();
    setMegaState(null, null);
    if (returnFocusToId && chevronRefs.current[returnFocusToId]) {
      chevronRefs.current[returnFocusToId].focus();
    }
  };

  const isMovingDiagonallyIntoPanel = () => {
    const pts = recentPointerMovesRef.current;
    if (pts.length < 2) return false;
    const first = pts[0];
    const last = pts[pts.length - 1];
    if (last.t - first.t > 180) return false;
    const dx = last.x - first.x;
    const dy = last.y - first.y;
    return dy > 3 && dy >= Math.abs(dx) * 0.45;
  };

  // Safe hover-intent (~160ms) with diagonal movement protection toward open panels
  const scheduleOpenMega = (id) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (activeMegaRef.current === id) {
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      return;
    }
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
    }

    const delay =
      activeMegaRef.current && isMovingDiagonallyIntoPanel()
        ? HOVER_DIAGONAL_GRACE_MS
        : HOVER_OPEN_DELAY_MS;

    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = null;
      setMegaState(id, "hover");
    }, delay);
  };

  const scheduleCloseMega = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      setMegaState(null, null);
    }, HOVER_CLOSE_DELAY_MS);
  };

  const handleNavBarMouseMove = (e) => {
    const now = Date.now();
    const next = [...recentPointerMovesRef.current, { x: e.clientX, y: e.clientY, t: now }].filter(
      (pt) => now - pt.t <= 160
    );
    recentPointerMovesRef.current = next.slice(-6);
  };

  // Keep active orange underline synced with catalogue route changes
  useEffect(() => {
    const onFilter = (e) => {
      const catId = normalizeCategoryId(e.detail?.categoryId || "all");
      if (catId && catId !== "all" && NAV_CATEGORIES.some((c) => c.id === catId)) {
        setActiveRouteCategory(catId);
      } else {
        setActiveRouteCategory(null);
      }
    };

    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash || hash === "#" || hash === "#featured") {
        setActiveRouteCategory(null);
        return;
      }
      const parsed = parseCatalogueHash(hash);
      if (parsed) {
        setActiveRouteCategory(
          parsed.categoryId && parsed.categoryId !== "all" && !parsed.isInvalidCategory
            ? parsed.categoryId
            : null
        );
      }
    };

    window.addEventListener("zw:filterCategory", onFilter);
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("zw:filterCategory", onFilter);
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && activeMegaRef.current) {
        e.preventDefault();
        const prevId = activeMegaRef.current;
        clearTimers();
        setMegaState(null, null);
        chevronRefs.current[prevId]?.focus();
      }
    };

    const handleOutsideMouseDown = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        clearTimers();
        setMegaState(null, null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideMouseDown);

    return () => {
      clearTimers();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideMouseDown);
    };
  }, []);

  const handleCategoryLabelClick = (e, catId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    clearTimers();
    setMegaState(null, null);
    setActiveRouteCategory(catId);
    navigateToCatalogueFilter({
      categoryId: catId,
      subId: null,
      heading: null,
      itemLabel: null,
      productIds: null,
    });
  };

  // Capture click intent on pointerdown BEFORE hover timers can flip state mid-click
  const handleChevronPointerDown = (e, catId) => {
    if (e.button !== 0) return;
    clearTimers();
    const currentlyOpenSame = activeMegaRef.current === catId;
    const justOpenedViaHover =
      currentlyOpenSame &&
      openMethodRef.current === "hover" &&
      Date.now() - lastOpenedAtRef.current < RECENT_HOVER_CLICK_PIN_MS;

    chevronPressActionRef.current = {
      catId,
      action: currentlyOpenSame && !justOpenedViaHover ? "close" : "open",
    };
  };

  const handleChevronClick = (e, catId) => {
    e.preventDefault();
    e.stopPropagation();
    clearTimers();

    const press = chevronPressActionRef.current;
    chevronPressActionRef.current = null;

    if (press && press.catId === catId) {
      if (press.action === "open") {
        openMegaImmediate(catId, "click");
      } else {
        setMegaState(null, null);
      }
      return;
    }

    // Keyboard Enter/Space activation or synthetic click without pointerdown
    if (activeMegaRef.current === catId) {
      setMegaState(null, null);
    } else {
      openMegaImmediate(catId, "keyboard");
    }
  };

  // Only close on focus leaving the entire wrapper (ignore clicks onto non-focusable panel margins where relatedTarget is null)
  const handleBlur = (e) => {
    if (
      e.relatedTarget &&
      wrapperRef.current &&
      !wrapperRef.current.contains(e.relatedTarget)
    ) {
      clearTimers();
      setMegaState(null, null);
    }
  };

  const openAndFocusFirstMenuItem = (catId) => {
    if (activeMegaRef.current === catId) {
      wrapperRef.current?.querySelector(`#zw-mega-${catId} a`)?.focus();
      return;
    }
    keyboardFocusRef.current = catId;
    openMegaImmediate(catId, "keyboard");
  };

  return (
    <div ref={wrapperRef} onMouseLeave={scheduleCloseMega} onBlur={handleBlur}>
      <nav
        className="zw-cat-nav-bar"
        aria-label={t("navbar.productCategories")}
        onMouseMove={handleNavBarMouseMove}
      >
        {NAV_CATEGORIES.map((cat, idx) => {
          const isMegaOpen = activeMegaId === cat.id;
          const isRouteActive = activeRouteCategory === cat.id;
          const isActive = isMegaOpen || isRouteActive;
          const nextCat = NAV_CATEGORIES[(idx + 1) % NAV_CATEGORIES.length];
          const prevCat =
            NAV_CATEGORIES[(idx - 1 + NAV_CATEGORIES.length) % NAV_CATEGORIES.length];

          return (
            <div
              key={cat.id}
              className={`zw-nav-item ${isActive ? "is-active" : ""} ${
                isRouteActive ? "is-current" : ""
              }`}
              onMouseEnter={() => scheduleOpenMega(cat.id)}
            >
              <a
                ref={(el) => {
                  linkRefs.current[cat.id] = el;
                }}
                href={buildCatalogueHash({ categoryId: cat.id })}
                aria-current={isRouteActive ? "page" : undefined}
                onMouseEnter={() => scheduleOpenMega(cat.id)}
                onClick={(e) => handleCategoryLabelClick(e, cat.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    openAndFocusFirstMenuItem(cat.id);
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    linkRefs.current[nextCat.id]?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    linkRefs.current[prevCat.id]?.focus();
                  }
                }}
                className={`zw-nav-link ${isActive ? "is-active" : ""}`}
              >
                {nav(cat.label)}
              </a>

              <button
                ref={(el) => {
                  chevronRefs.current[cat.id] = el;
                }}
                type="button"
                aria-expanded={isMegaOpen}
                aria-haspopup="true"
                aria-controls={`zw-mega-${cat.id}`}
                aria-label={t("navbar.toggleCategory", { category: nav(cat.label) })}
                onMouseEnter={() => scheduleOpenMega(cat.id)}
                onMouseDown={(e) => handleChevronPointerDown(e, cat.id)}
                onClick={(e) => handleChevronClick(e, cat.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    openAndFocusFirstMenuItem(cat.id);
                  } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    chevronRefs.current[nextCat.id]?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    chevronRefs.current[prevCat.id]?.focus();
                  }
                }}
                className={`zw-nav-chevron-btn ${isMegaOpen ? "is-open" : ""}`}
              >
                <ChevronDown
                  size={11}
                  strokeWidth={1.9}
                  style={{
                    transform: isMegaOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.25s ease",
                    pointerEvents: "none",
                  }}
                />
              </button>
            </div>
          );
        })}
      </nav>

      {/* Reusable Full-Width Mega Menu Panels */}
      {NAV_CATEGORIES.map((cat) => (
        <MegaMenu
          key={cat.id}
          item={cat}
          isOpen={activeMegaId === cat.id}
          onEnter={() => openMegaImmediate(cat.id, openMethodRef.current || "hover")}
          onLeave={scheduleCloseMega}
          onClose={() => closeMegaNow(null)}
        />
      ))}
    </div>
  );
}
