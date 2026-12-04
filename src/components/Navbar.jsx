// Reusable Main Navbar component with ~165ms hover-intent mega menu, direct category navigation & keyboard support.
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  NAV_CATEGORIES,
  buildCatalogueHash,
  navigateToCatalogueFilter,
  normalizeCategoryId,
  parseCatalogueHash,
} from "../data/navigation";
import MegaMenu from "./MegaMenu";
import "./Navigation.css";

function getRouteActiveCategory() {
  if (typeof window === "undefined") return null;
  const parsed = parseCatalogueHash(window.location.hash);
  if (parsed && parsed.categoryId && parsed.categoryId !== "all" && !parsed.isInvalidCategory) {
    return parsed.categoryId;
  }
  return null;
}

export default function Navbar() {
  const [activeMegaId, setActiveMegaId] = useState(null);
  const [activeRouteCategory, setActiveRouteCategory] = useState(getRouteActiveCategory);

  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const wrapperRef = useRef(null);
  const linkRefs = useRef({});
  const chevronRefs = useRef({});

  const clearTimers = () => {
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);
  };

  const openMegaImmediate = (id) => {
    clearTimers();
    setActiveMegaId(id);
  };

  // Hover delay (~165ms) prevents diagonal pointer movement from flickering adjacent categories
  const scheduleOpenMega = (id) => {
    clearTimers();
    if (activeMegaId === id) return;
    openTimerRef.current = setTimeout(() => {
      setActiveMegaId(id);
    }, 165);
  };

  const scheduleCloseMega = () => {
    clearTimers();
    closeTimerRef.current = setTimeout(() => {
      setActiveMegaId(null);
    }, 185);
  };

  const closeMegaNow = (returnFocusToId = null) => {
    clearTimers();
    setActiveMegaId(null);
    if (returnFocusToId && chevronRefs.current[returnFocusToId]) {
      chevronRefs.current[returnFocusToId].focus();
    }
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
      if (e.key === "Escape" && activeMegaId) {
        e.preventDefault();
        const prevId = activeMegaId;
        clearTimers();
        setActiveMegaId(null);
        chevronRefs.current[prevId]?.focus();
      }
    };

    const handleOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        clearTimers();
        setActiveMegaId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      clearTimers();
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [activeMegaId]);

  const handleCategoryLabelClick = (e, catId) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    clearTimers();
    setActiveMegaId(null);
    setActiveRouteCategory(catId);
    navigateToCatalogueFilter({
      categoryId: catId,
      subId: null,
      heading: null,
      itemLabel: null,
      productIds: null,
    });
  };

  // Dedicated single-click toggle on chevron without onFocus race condition
  const handleChevronClick = (e, catId) => {
    e.preventDefault();
    e.stopPropagation();
    clearTimers();
    setActiveMegaId((prev) => (prev === catId ? null : catId));
  };

  const handleBlur = (e) => {
    if (wrapperRef.current && !wrapperRef.current.contains(e.relatedTarget)) {
      clearTimers();
      setActiveMegaId(null);
    }
  };

  const openAndFocusFirstMenuItem = (catId) => {
    openMegaImmediate(catId);
    requestAnimationFrame(() => {
      const firstLink = document.querySelector(
        `#zw-mega-${catId} a, #zw-mega-${catId} button`
      );
      firstLink?.focus();
    });
  };

  return (
    <div ref={wrapperRef} onMouseLeave={scheduleCloseMega} onBlur={handleBlur}>
      <nav className="zw-cat-nav-bar" aria-label="Product Categories">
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
                {cat.label}
              </a>

              <button
                ref={(el) => {
                  chevronRefs.current[cat.id] = el;
                }}
                type="button"
                aria-expanded={isMegaOpen}
                aria-haspopup="true"
                aria-controls={`zw-mega-${cat.id}`}
                aria-label={`Toggle ${cat.label} submenu`}
                onClick={(e) => handleChevronClick(e, cat.id)}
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
                  } else if (e.key === " ") {
                    e.preventDefault();
                    setActiveMegaId((prev) => (prev === cat.id ? null : cat.id));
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
          onEnter={() => openMegaImmediate(cat.id)}
          onLeave={scheduleCloseMega}
          onClose={() => closeMegaNow(null)}
        />
      ))}
    </div>
  );
}
